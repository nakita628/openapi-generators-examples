import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getAchmeainsurancecontractsHandler = defineHandler({
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getAchmeainsurancecontractsAchmeaInsuranceContractIdInsuredwagecalculationpercentagesHandler =
  defineHandler({
    param: z.object({ achmeaInsuranceContractId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getAowDateHandler = defineHandler({
  query: z.object({ dateOfBirth: z.iso.date() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getApplicationsApplicationIdAuthorizationsHandler = defineHandler({
  param: z.object({ applicationId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getApplicationsApplicationIdLogoHandler = defineHandler({
  param: z.object({ applicationId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getChamberofcommerceChamberOfCommerceNumberCompanyinformationHandler = defineHandler({
  param: z.object({ chamberOfCommerceNumber: z.string() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getDatanewbusinessFunctionsHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getDatanewbusinessTokenHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getLocationservicesAddressHandler = defineHandler({
  query: z.object({
    postalCode: z.string(),
    houseNumber: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersHandler = defineHandler({
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersApplicationsetsApplicationSetIdHandler = defineHandler({
  param: z.object({ applicationSetId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersApplicationsetsApplicationSetIdHandler = defineHandler({
  param: z.object({ applicationSetId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersAuthorizationsetsAuthorizationsetidHandler = defineHandler({
  param: z.object({ authorizationsetid: z.string() }),
  query: z.object({ authorizationSetId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const deleteProvidersEmailidentitiesEmailIdentityIdHandler = defineHandler({
  param: z.object({ emailIdentityId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const postProvidersEmailidentitiesEmailIdentityIdSendtestemailHandler = defineHandler({
  param: z.object({ emailIdentityId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersHandler = defineHandler({
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const patchProvidersEmployersAnnouncementsHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
  json: z.array(
    z.object({
      action: z
        .literal('markAsRead')
        .meta({ description: 'The action to perform on the announcement', readOnly: false }),
      id: z
        .uuid()
        .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
        .meta({
          description: 'The unique identifier of an object (GUID/UUID)',
          examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
          readOnly: false,
        }),
    }),
  ),
})

export const getProvidersEmployersBenefitinkindtypesBenefitInKindTypeIdHandler = defineHandler({
  param: z.object({ benefitInKindTypeId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersBenefitinkindtypesBenefitInKindTypeIdHandler = defineHandler({
  param: z.object({ benefitInKindTypeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersBenefitinkindtypesBenefitInKindTypeIdHandler = defineHandler({
  param: z.object({ benefitInKindTypeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const patchProvidersEmployersConceptemployeesImportPayrollAdministrationIdHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.string() }),
    query: z.object({ conceptEmployeeId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
    form: z.file(),
  })

export const getProvidersEmployersConceptemployeesMetadataPayrollAdministrationPayrollAdministrationIdPayScalePayscaleKeyPaygradePaygradeKeyHandler =
  defineHandler({
    param: z.object({
      payrollAdministrationId: z.uuid(),
      payscaleKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      paygradeKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({
      date: z.iso.date().exactOptional(),
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersConceptemployeesMinimizedConceptEmployeeIdHandler = defineHandler(
  {
    param: z.object({ conceptEmployeeId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  },
)

export const putProvidersEmployersConceptemployeesMinimizedConceptEmployeeIdHandler = defineHandler(
  {
    param: z.object({ conceptEmployeeId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  },
)

export const getProvidersEmployersConceptemployeesConceptEmployeeIdHandler = defineHandler({
  param: z.object({ conceptEmployeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersConceptemployeesConceptEmployeeIdHandler = defineHandler({
  param: z.object({ conceptEmployeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersConceptemployeesConceptEmployeeIdHandler = defineHandler({
  param: z.object({ conceptEmployeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const postProvidersEmployersConceptemployeesConceptEmployeeIdAssessmentInitiateHandler =
  defineHandler({
    param: z.object({ conceptEmployeeId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdCitizenservicenumberHandler =
  defineHandler({
    param: z.object({ conceptEmployeeId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersConceptemployeesConceptEmployeeIdCitizenservicenumberHandler =
  defineHandler({
    param: z.object({ conceptEmployeeId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const patchProvidersEmployersConceptemployeesConceptEmployeeIdConvertToEmployeeHandler =
  defineHandler({
    param: z.object({ conceptEmployeeId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
      'x-validateonly': z.stringbool().exactOptional(),
    }),
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsHandler = defineHandler(
  {
    param: z.object({ conceptEmployeeId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  },
)

export const postProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsHandler =
  defineHandler({
    param: z.object({ conceptEmployeeId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdHandler =
  defineHandler({
    param: z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
    }),
  })

export const putProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdHandler =
  defineHandler({
    param: z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const deleteProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdHandler =
  defineHandler({
    param: z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdAudittrailHandler =
  defineHandler({
    param: z.object({ documentId: z.string(), conceptEmployeeId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdSignatureHandler =
  defineHandler({
    param: z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const deleteProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdSignatureHandler =
  defineHandler({
    param: z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdSignatureInitiateHandler =
  defineHandler({
    param: z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdSignatureReportHandler =
  defineHandler({
    param: z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersConceptemployeesConceptEmployeeIdDocumenttemplatesDocumentIdGeneratedocumentHandler =
  defineHandler({
    param: z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersConceptemployeesConceptEmployeeIdDocumenttemplatesDocumentIdGeneratedocumentPreviewHandler =
  defineHandler({
    param: z.object({ conceptEmployeeId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdDossierHandler = defineHandler({
  param: z.object({ conceptEmployeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const deleteProvidersEmployersConceptemployeesConceptEmployeeIdDossierHandler =
  defineHandler({
    param: z.object({ conceptEmployeeId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const postProvidersEmployersConceptemployeesConceptEmployeeIdPreboardingtrajectoryHandler =
  defineHandler({
    param: z.object({ conceptEmployeeId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const patchProvidersEmployersConceptemployeesConceptEmployeeIdPreboardingtrajectoryHandler =
  defineHandler({
    param: z.object({ conceptEmployeeId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdSelfserviceHandler =
  defineHandler({
    param: z.object({ conceptEmployeeId: z.string() }),
    query: z.object({
      employeeId: z.uuid(),
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersContractcodesContractCodeIdHandler = defineHandler({
  param: z.object({ contractCodeId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersContractcodesContractCodeIdHandler = defineHandler({
  param: z.object({ contractCodeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersContractcodesContractCodeIdHandler = defineHandler({
  param: z.object({ contractCodeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersEmployersCustomfieldsCustomFieldIdHandler = defineHandler({
  param: z.object({ customFieldId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersCustomfieldsCustomFieldIdHandler = defineHandler({
  param: z.object({ customFieldId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersCustomfieldsCustomFieldIdHandler = defineHandler({
  param: z.object({ customFieldId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersEmployersCustomholidaysCustomHolidayIdHandler = defineHandler({
  param: z.object({ customHolidayId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersCustomholidaysCustomHolidayIdHandler = defineHandler({
  param: z.object({ customHolidayId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersCustomholidaysCustomHolidayIdHandler = defineHandler({
  param: z.object({ customHolidayId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersEmployersDepartmentsDepartmentIdHandler = defineHandler({
  param: z.object({ departmentId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersDepartmentsDepartmentIdHandler = defineHandler({
  param: z.object({ departmentId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const getProvidersEmployersEducationfurtherindicationsEducationFurtherIndicationIdHandler =
  defineHandler({
    param: z.object({ educationFurtherIndicationId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEducationfurtherindicationsEducationFurtherIndicationIdHandler =
  defineHandler({
    param: z.object({ educationFurtherIndicationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEducationfurtherindicationsEducationFurtherIndicationIdHandler =
  defineHandler({
    param: z.object({ educationFurtherIndicationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEducationtypesEducationTypeIdHandler = defineHandler({
  param: z.object({ educationTypeId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEducationtypesEducationTypeIdHandler = defineHandler({
  param: z.object({ educationTypeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersEducationtypesEducationTypeIdHandler = defineHandler({
  param: z.object({ educationTypeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const deleteProvidersEmployersEmailidentitiesEmailIdentityIdHandler = defineHandler({
  param: z.object({ emailIdentityId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const postProvidersEmployersEmailidentitiesEmailIdentityIdSendtestemailHandler =
  defineHandler({
    param: z.object({ emailIdentityId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesAbsencesAbsencecontactHistoryAbsencecontactHistoryIdHandler =
  defineHandler({
    param: z.object({ absencecontactHistoryId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesAbsencesAbsencecontactHistoryAbsencecontactHistoryIdHandler =
  defineHandler({
    param: z.object({ absencecontactHistoryId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesAbsencesAbsencecontactHistoryAbsencecontactHistoryIdHandler =
  defineHandler({
    param: z.object({ absencecontactHistoryId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesAbsencesAbsenceprogressAbsenceProgressIdHandler =
  defineHandler({
    param: z.object({ absenceProgressId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesAbsencesAbsenceprogressAbsenceProgressIdHandler =
  defineHandler({
    param: z.object({ absenceProgressId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesAbsencesAbsenceprogressAbsenceProgressIdHandler =
  defineHandler({
    param: z.object({ absenceProgressId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesAbsencesAbsenceIdHandler = defineHandler({
  param: z.object({ absenceId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEmployeesAbsencesAbsenceIdHandler = defineHandler({
  param: z.object({ absenceId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersEmployeesAbsencesAbsenceIdHandler = defineHandler({
  param: z.object({ absenceId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersEmployersEmployeesAbsencesAbsenceIdAbsencecontactHistoryHandler =
  defineHandler({
    param: z.object({ absenceId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesAbsencesAbsenceIdAbsencecontactHistoryHandler =
  defineHandler({
    param: z.object({ absenceId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesAbsencesAbsenceIdAbsenceprogressHandler = defineHandler({
  param: z.object({ absenceId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployeesAbsencesAbsenceIdAbsenceprogressHandler = defineHandler(
  {
    param: z.object({ absenceId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  },
)

export const patchProvidersEmployersEmployeesAbsencesAbsenceIdCloseabsenceHandler = defineHandler({
  param: z.object({ absenceId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const patchProvidersEmployersEmployeesAbsencesAbsenceIdReopenabsenceHandler = defineHandler({
  param: z.object({ absenceId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const getProvidersEmployersEmployeesChildrenChildIdHandler = defineHandler({
  param: z.object({ childId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEmployeesChildrenChildIdHandler = defineHandler({
  param: z.object({ childId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersEmployeesChildrenChildIdHandler = defineHandler({
  param: z.object({ childId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersEmployersEmployeesContactsContactIdHandler = defineHandler({
  param: z.object({ contactId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEmployeesContactsContactIdHandler = defineHandler({
  param: z.object({ contactId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersEmployeesContactsContactIdHandler = defineHandler({
  param: z.object({ contactId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersEmployersEmployeesCustomfieldsEmployeeCustomFieldIdHandler = defineHandler(
  {
    param: z.object({ employeeCustomFieldId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  },
)

export const putProvidersEmployersEmployeesCustomfieldsEmployeeCustomFieldIdHandler = defineHandler(
  {
    param: z.object({ employeeCustomFieldId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  },
)

export const deleteProvidersEmployersEmployeesCustomfieldsEmployeeCustomFieldIdHandler =
  defineHandler({
    param: z.object({ employeeCustomFieldId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEducationsEmployeeEducationIdHandler = defineHandler({
  param: z.object({ employeeEducationId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEmployeesEducationsEmployeeEducationIdHandler = defineHandler({
  param: z.object({ employeeEducationId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersEmployeesEducationsEmployeeEducationIdHandler = defineHandler({
  param: z.object({ employeeEducationId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const patchProvidersEmployersEmployeesEmploymentsWageProposalsHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployeesEmploymentsAbpfundsAbpFundIdHandler = defineHandler({
  param: z.object({ abpFundId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEmployeesEmploymentsAbpfundsAbpFundIdHandler = defineHandler({
  param: z.object({ abpFundId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersEmployeesEmploymentsAbpfundsAbpFundIdHandler = defineHandler({
  param: z.object({ abpFundId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersEmployersEmployeesEmploymentsAttachmentsofearningsAttachmentOfEarningsIdHandler =
  defineHandler({
    param: z.object({ attachmentOfEarningsId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsAttachmentsofearningsAttachmentOfEarningsIdHandler =
  defineHandler({
    param: z.object({ attachmentOfEarningsId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsAttachmentsofearningsAttachmentOfEarningsIdHandler =
  defineHandler({
    param: z.object({ attachmentOfEarningsId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsBasesforcalculationBaseforcalculationIdHandler =
  defineHandler({
    param: z.object({ baseforcalculationId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsBasesforcalculationBaseforcalculationIdHandler =
  defineHandler({
    param: z.object({ baseforcalculationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsBasesforcalculationBaseforcalculationIdHandler =
  defineHandler({
    param: z.object({ baseforcalculationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsBasesforemploymentfundcalculationBaseforemploymentfundcalculationIdHandler =
  defineHandler({
    param: z.object({ baseforemploymentfundcalculationId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsBasesforemploymentfundcalculationBaseforemploymentfundcalculationIdHandler =
  defineHandler({
    param: z.object({ baseforemploymentfundcalculationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsBasesforemploymentfundcalculationBaseforemploymentfundcalculationIdHandler =
  defineHandler({
    param: z.object({ baseforemploymentfundcalculationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsBenefitsAndDeductionsBenefitsanddeductionsIdHandler =
  defineHandler({
    param: z.object({ benefitsanddeductionsId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsBenefitsAndDeductionsBenefitsanddeductionsIdHandler =
  defineHandler({
    param: z.object({ benefitsanddeductionsId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsBenefitsAndDeductionsBenefitsanddeductionsIdHandler =
  defineHandler({
    param: z.object({ benefitsanddeductionsId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsBenefitsinkindBenefitInKindIdHandler =
  defineHandler({
    param: z.object({ benefitInKindId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsBenefitsinkindBenefitInKindIdHandler =
  defineHandler({
    param: z.object({ benefitInKindId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsBenefitsinkindBenefitInKindIdHandler =
  defineHandler({
    param: z.object({ benefitInKindId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsCompanycarsCompanyCarIdHandler =
  defineHandler({
    param: z.object({ companyCarId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsCompanycarsCompanyCarIdHandler =
  defineHandler({
    param: z.object({ companyCarId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsCompanycarsCompanyCarIdHandler =
  defineHandler({
    param: z.object({ companyCarId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsCostperhourCostperhourIdHandler =
  defineHandler({
    param: z.object({ costperhourId: z.string() }),
    query: z.object({ costPerHourId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsCostperhourCostperhourIdHandler =
  defineHandler({
    param: z.object({ costperhourId: z.string() }),
    query: z.object({ costPerHourId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsCostperhourCostperhourIdHandler =
  defineHandler({
    param: z.object({ costperhourId: z.string() }),
    query: z.object({ costPerHourId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsCustomfieldsEmploymentCustomFieldIdHandler =
  defineHandler({
    param: z.object({ employmentCustomFieldId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsCustomfieldsEmploymentCustomFieldIdHandler =
  defineHandler({
    param: z.object({ employmentCustomFieldId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsCustomfieldsEmploymentCustomFieldIdHandler =
  defineHandler({
    param: z.object({ employmentCustomFieldId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsCustomnotificationsCustomNotificationIdHandler =
  defineHandler({
    param: z.object({ customNotificationId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsCustomnotificationsCustomNotificationIdHandler =
  defineHandler({
    param: z.object({ customNotificationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsCustomnotificationsCustomNotificationIdHandler =
  defineHandler({
    param: z.object({ customNotificationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const patchProvidersEmployersEmployeesEmploymentsDeclarationsProcessHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
  }),
})

export const patchProvidersEmployersEmployeesEmploymentsDeclarationsReviewHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployeesEmploymentsDeclarationsDeclarationIdHandler =
  defineHandler({
    param: z.object({ declarationId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsDeclarationsDeclarationIdAttachmentHandler =
  defineHandler({
    param: z.object({ declarationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsDeclarationsDeclarationIdAudittrailHandler =
  defineHandler({
    param: z.object({ declarationId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsDeviatingawfcontributionsDeviatingAwfContributionIdHandler =
  defineHandler({
    param: z.object({ deviatingAwfContributionId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsDeviatingawfcontributionsDeviatingAwfContributionIdHandler =
  defineHandler({
    param: z.object({ deviatingAwfContributionId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsDeviatingawfcontributionsDeviatingAwfContributionIdHandler =
  defineHandler({
    param: z.object({ deviatingAwfContributionId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsDeviatinghourlywagesDeviatingHourlyWageIdHandler =
  defineHandler({
    param: z.object({ deviatingHourlyWageId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsDeviatinghourlywagesDeviatingHourlyWageIdHandler =
  defineHandler({
    param: z.object({ deviatingHourlyWageId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsDeviatinghourlywagesDeviatingHourlyWageIdHandler =
  defineHandler({
    param: z.object({ deviatingHourlyWageId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentfundsEmploymentFundIdHandler =
  defineHandler({
    param: z.object({ employmentFundId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsEmploymentfundsEmploymentFundIdHandler =
  defineHandler({
    param: z.object({ employmentFundId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsEmploymentfundsEmploymentFundIdHandler =
  defineHandler({
    param: z.object({ employmentFundId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsFiscalcompanycarsFiscalCompanyCarIdHandler =
  defineHandler({
    param: z.object({ fiscalCompanyCarId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsFiscalcompanycarsFiscalCompanyCarIdHandler =
  defineHandler({
    param: z.object({ fiscalCompanyCarId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsFiscalcompanycarsFiscalCompanyCarIdHandler =
  defineHandler({
    param: z.object({ fiscalCompanyCarId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsFiscalpropertiesFiscalPropertiesIdHandler =
  defineHandler({
    param: z.object({ fiscalPropertiesId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsFiscalpropertiesFiscalPropertiesIdHandler =
  defineHandler({
    param: z.object({ fiscalPropertiesId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsFiscalpropertiesFiscalPropertiesIdHandler =
  defineHandler({
    param: z.object({ fiscalPropertiesId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsHealthcareinsuranceactconfigurationsHealthcareInsuranceActConfigurationIdHandler =
  defineHandler({
    param: z.object({ healthcareInsuranceActConfigurationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsHealthcareinsuranceactconfigurationsHealthcareInsuranceActConfigurationIdHandler =
  defineHandler({
    param: z.object({ healthcareInsuranceActConfigurationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsHealthcareinsuranceactconfigurationsHealthcareInsuranceActConfigurationIdHandler =
  defineHandler({
    param: z.object({ healthcareInsuranceActConfigurationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsJournalallocationsJournalAllocationIdHandler =
  defineHandler({
    param: z.object({ journalAllocationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsJournalallocationsJournalAllocationIdHandler =
  defineHandler({
    param: z.object({ journalAllocationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsJournalallocationsJournalAllocationIdHandler =
  defineHandler({
    param: z.object({ journalAllocationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsLeaveLeaveIdHandler = defineHandler({
  param: z.object({ leaveId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEmployeesEmploymentsLeaveLeaveIdHandler = defineHandler({
  param: z.object({ leaveId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersEmployeesEmploymentsLeaveLeaveIdHandler = defineHandler({
  param: z.object({ leaveId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersEmployersEmployeesEmploymentsLeaveLeaveIdMetadataHandler = defineHandler({
  param: z.object({ leaveId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const patchProvidersEmployersEmployeesEmploymentsLeaverequestsHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployeesEmploymentsLeaverequestsLeaveRequestIdHandler =
  defineHandler({
    param: z.object({ leaveRequestId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsLeaverequestsLeaveRequestIdHandler =
  defineHandler({
    param: z.object({ leaveRequestId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsNotesNoteIdHandler = defineHandler({
  param: z.object({ noteId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEmployeesEmploymentsNotesNoteIdHandler = defineHandler({
  param: z.object({ noteId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersEmployeesEmploymentsNotesNoteIdHandler = defineHandler({
  param: z.object({ noteId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersEmployersEmployeesEmploymentsOrganizationalentitiesOrganizationalEntityIdHandler =
  defineHandler({
    param: z.object({ organizationalEntityId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsOrganizationalentitiesOrganizationalEntityIdHandler =
  defineHandler({
    param: z.object({ organizationalEntityId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsOrganizationalentitiesOrganizationalEntityIdHandler =
  defineHandler({
    param: z.object({ organizationalEntityId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsOtherPayrollVariablesOtherPayrollVariablesIdHandler =
  defineHandler({
    param: z.object({ otherPayrollVariablesId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsOtherPayrollVariablesOtherPayrollVariablesIdHandler =
  defineHandler({
    param: z.object({ otherPayrollVariablesId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsOtherPayrollVariablesOtherPayrollVariablesIdHandler =
  defineHandler({
    param: z.object({ otherPayrollVariablesId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsPaymentinformationnonsepaPaymentInformationNonSepaIdHandler =
  defineHandler({
    param: z.object({ paymentInformationNonSepaId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsPaymentinformationnonsepaPaymentInformationNonSepaIdHandler =
  defineHandler({
    param: z.object({ paymentInformationNonSepaId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsPaymentinformationnonsepaPaymentInformationNonSepaIdHandler =
  defineHandler({
    param: z.object({ paymentInformationNonSepaId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsPaymentinformationsepaPaymentInformationSepaIdHandler =
  defineHandler({
    param: z.object({ paymentInformationSepaId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsPaymentinformationsepaPaymentInformationSepaIdHandler =
  defineHandler({
    param: z.object({ paymentInformationSepaId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsPaymentinformationsepaPaymentInformationSepaIdHandler =
  defineHandler({
    param: z.object({ paymentInformationSepaId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsPaymentinformationsepaseparatepaymentsPaymentInformationSepaSeparatePaymentIdHandler =
  defineHandler({
    param: z.object({ paymentInformationSepaSeparatePaymentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsPaymentinformationsepaseparatepaymentsPaymentInformationSepaSeparatePaymentIdHandler =
  defineHandler({
    param: z.object({ paymentInformationSepaSeparatePaymentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsPaymentinformationsepaseparatepaymentsPaymentInformationSepaSeparatePaymentIdHandler =
  defineHandler({
    param: z.object({ paymentInformationSepaSeparatePaymentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsPayrollperioddataPayrollperioddataIdHandler =
  defineHandler({
    param: z.object({ payrollperioddataId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsPayrollperioddataPayrollperioddataIdHandler =
  defineHandler({
    param: z.object({ payrollperioddataId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsPayrollperioddataPayrollperioddataIdHandler =
  defineHandler({
    param: z.object({ payrollperioddataId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsPensionbenefitsPensionBenefitIdHandler =
  defineHandler({
    param: z.object({ pensionBenefitId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsPensionbenefitsPensionBenefitIdHandler =
  defineHandler({
    param: z.object({ pensionBenefitId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsPensionbenefitsPensionBenefitIdHandler =
  defineHandler({
    param: z.object({ pensionBenefitId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsProtectedearningsProtectedEarningsIdHandler =
  defineHandler({
    param: z.object({ protectedEarningsId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsProtectedearningsProtectedEarningsIdHandler =
  defineHandler({
    param: z.object({ protectedEarningsId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsProtectedearningsProtectedEarningsIdHandler =
  defineHandler({
    param: z.object({ protectedEarningsId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsSocialsecuritybenefitsSocialSecurityBenefitIdHandler =
  defineHandler({
    param: z.object({ socialSecurityBenefitId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsSocialsecuritybenefitsSocialSecurityBenefitIdHandler =
  defineHandler({
    param: z.object({ socialSecurityBenefitId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsSocialsecuritybenefitsSocialSecurityBenefitIdHandler =
  defineHandler({
    param: z.object({ socialSecurityBenefitId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsSocialsecurityconfigurationsSocialSecurityConfigurationIdHandler =
  defineHandler({
    param: z.object({ socialSecurityConfigurationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsSocialsecurityconfigurationsSocialSecurityConfigurationIdHandler =
  defineHandler({
    param: z.object({ socialSecurityConfigurationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsSocialsecurityconfigurationsSocialSecurityConfigurationIdHandler =
  defineHandler({
    param: z.object({ socialSecurityConfigurationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsWachtgeldWachtegeldenIdHandler =
  defineHandler({
    param: z.object({ wachtegeldenId: z.string() }),
    query: z.object({ wachtgeldId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsWachtgeldWachtegeldenIdHandler =
  defineHandler({
    param: z.object({ wachtegeldenId: z.string() }),
    query: z.object({ wachtgeldId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsWachtgeldWachtegeldenIdHandler =
  defineHandler({
    param: z.object({ wachtegeldenId: z.string() }),
    query: z.object({ wachtgeldId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsWagesWageIdHandler = defineHandler({
  param: z.object({ wageId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEmployeesEmploymentsWagesWageIdHandler = defineHandler({
  param: z.object({ wageId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersEmployeesEmploymentsWagesWageIdHandler = defineHandler({
  param: z.object({ wageId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersEmployersEmployeesEmploymentsWorkinghoursWorkinghoursIdHandler =
  defineHandler({
    param: z.object({ workinghoursId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsWorkinghoursWorkinghoursIdHandler =
  defineHandler({
    param: z.object({ workinghoursId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsWorkinghoursWorkinghoursIdHandler =
  defineHandler({
    param: z.object({ workinghoursId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdHandler = defineHandler({
  param: z.object({ employmentId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEmployeesEmploymentsEmploymentIdHandler = defineHandler({
  param: z.object({ employmentId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdHandler = defineHandler({
  param: z.object({ employmentId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdAbpfundsHandler = defineHandler({
  param: z.object({ employmentId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdAbpfundsHandler = defineHandler({
  param: z.object({ employmentId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdAttachmentsofearningsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdAttachmentsofearningsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdBasesforcalculationHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdBasesforcalculationHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdBasesforemploymentfundcalculationHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdBasesforemploymentfundcalculationHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdBenefitsInKindHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdBenefitsInKindHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdBenefitsanddeductionsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdBenefitsanddeductionsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdCompanycarsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdCompanycarsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdCorrectstartdateHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdCostperhourHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      includeEstimation: z.stringbool().exactOptional(),
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdCostperhourHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdCustomfieldsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdCustomfieldsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdCustomnotificationsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdCustomnotificationsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDeclarationsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDeviatingawfcontributionsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdDeviatingawfcontributionsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDeviatinghourlywagesHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdDeviatinghourlywagesHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsHandler = defineHandler({
  param: z.object({ employmentId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsHandler = defineHandler(
  {
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  },
)

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
    }),
  })

export const putProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdAudittrailHandler =
  defineHandler({
    param: z.object({ documentId: z.string(), employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdSignatureHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const deleteProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdSignatureHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdSignatureInitiateHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdSignatureReportHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdDocumenttemplatesDocumentIdGeneratedocumentHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdDocumenttemplatesDocumentIdGeneratedocumentPreviewHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdEmployeeprofileHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdEmploymentfundsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdEmploymentfundsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdFiscalcompanycarsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdFiscalcompanycarsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdFiscalpropertiesHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdFiscalpropertiesHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdHealthcareinsuranceactconfigurationsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdHealthcareinsuranceactconfigurationsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdJournalallocationsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdJournalallocationsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveHandler = defineHandler({
  param: z.object({ employmentId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveHandler = defineHandler({
  param: z.object({ employmentId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveDefaultsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveMetadataHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveOverviewYearHandler =
  defineHandler({
    param: z.object({
      employmentId: z.uuid(),
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [2018] }),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveProposedleavehoursHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      startDate: z
        .string()
        .regex(/date/)
        .meta({ examples: ['2022-08-01'] })
        .exactOptional(),
      endDate: z
        .string()
        .regex(/date/)
        .meta({ examples: ['2022-08-07'] })
        .exactOptional(),
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeavebalancesHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeavepoliciesHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdLeavepoliciesHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
    json: z.array(
      z.object({
        action: z
          .enum(['link', 'unlink'])
          .meta({ description: 'The action to perform.', readOnly: false }),
        id: z
          .uuid()
          .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
          .meta({
            description: 'The unique identifier (GUID/UUID) of the leave policy',
            examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
            readOnly: false,
          }),
      }),
    ),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaverequestsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdNotesHandler = defineHandler({
  param: z.object({ employmentId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdNotesHandler = defineHandler({
  param: z.object({ employmentId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdOrganizationalentitiesHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdOrganizationalentitiesHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdOtherPayrollVariablesHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdOtherPayrollVariablesHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationnonsepaHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationnonsepaHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationsepaHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationsepaHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationsepaseparatepaymentsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationsepaseparatepaymentsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollSimulatorDataHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollperioddataHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollperioddataHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollperioddataHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollperiodresultsYearYearHandler =
  defineHandler({
    param: z.object({
      employmentId: z.uuid(),
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [2018] }),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayslipsHandler = defineHandler({
  param: z.object({ employmentId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayslipsSummaryPayrollPeriodIdHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid(), payrollPeriodId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayslipsPayrollrunIdHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid(), payrollrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayslipsYearHandler =
  defineHandler({
    param: z.object({
      employmentId: z.uuid(),
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [2018] }),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPensionbenefitsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdPensionbenefitsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdProtectedearningsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdProtectedearningsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdReinstateHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdSocialsecuritybenefitsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdSocialsecuritybenefitsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdSocialsecurityconfigurationsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdSocialsecurityconfigurationsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdTerminateHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdTransitioncompensationHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdTransitioncompensationCalculateHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdTransitioncompensationCalculateDefaultsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdWachtgeldHandler = defineHandler({
  param: z.object({ employmentId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdWachtgeldHandler = defineHandler(
  {
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  },
)

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdWageprojectionHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdWageprojectionBasedOnDefaultClaConfigurationHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdWagesHandler = defineHandler({
  param: z.object({ employmentId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdWagesHandler = defineHandler({
  param: z.object({ employmentId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdWagesheetYearHandler =
  defineHandler({
    param: z.object({
      employmentId: z.uuid(),
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [2018] }),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdWorkinghoursHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdWorkinghoursHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdYearendstatementsHandler =
  defineHandler({
    param: z.object({ employmentId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdYearendstatementsYearHandler =
  defineHandler({
    param: z.object({
      employmentId: z.uuid(),
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [2018] }),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesNotesNoteIdHandler = defineHandler({
  param: z.object({ noteId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEmployeesNotesNoteIdHandler = defineHandler({
  param: z.object({ noteId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersEmployeesNotesNoteIdHandler = defineHandler({
  param: z.object({ noteId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersEmployersEmployeesPartnersPartnerIdHandler = defineHandler({
  param: z.object({ partnerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEmployeesPartnersPartnerIdHandler = defineHandler({
  param: z.object({ partnerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersEmployeesPartnersPartnerIdHandler = defineHandler({
  param: z.object({ partnerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const patchProvidersEmployersEmployeesSelfserviceHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployeesEmployeeIdHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEmployeesEmployeeIdHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const getProvidersEmployersEmployeesEmployeeIdAbsencesHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployeesEmployeeIdAbsencesHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployeesEmployeeIdAbsencesOverviewHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  query: z.object({
    startDate: z
      .string()
      .regex(/date/)
      .meta({ examples: ['2020-08-01'] }),
    endDate: z
      .string()
      .regex(/date/)
      .meta({ examples: ['2020-08-31'] }),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployeesEmployeeIdBenifyurlHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployeesEmployeeIdChangeaddressrequestHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const postProvidersEmployersEmployeesEmployeeIdChangecontactinformationrequestHandler =
  defineHandler({
    param: z.object({ employeeId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployeesEmployeeIdChildrenHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployeesEmployeeIdChildrenHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployeesEmployeeIdCitizenservicenumberHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEmployeesEmployeeIdCitizenservicenumberHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const getProvidersEmployersEmployeesEmployeeIdContactsHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployeesEmployeeIdContactsHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployeesEmployeeIdCustomfieldsHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployeesEmployeeIdCustomfieldsHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployeesEmployeeIdEducationsHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployeesEmployeeIdEducationsHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployeesEmployeeIdEmploymentsHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployeesEmployeeIdEmploymentsHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployeesEmployeeIdNotesHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployeesEmployeeIdNotesHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployeesEmployeeIdOccupationaldisabilitiesHandler =
  defineHandler({
    param: z.object({ employeeId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmployeeIdPartnersHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployeesEmployeeIdPartnersHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployeesEmployeeIdPhotoHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployeesEmployeeIdPhotoHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const deleteProvidersEmployersEmployeesEmployeeIdPhotoHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersEmployersEmployeesEmployeeIdPhotoVersionHandler = defineHandler({
  param: z.object({ employeeId: z.uuid(), version: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const patchProvidersEmployersEmployeesEmployeeIdRevokeEmployeeSelfServiceAccessHandler =
  defineHandler({
    param: z.object({ employeeId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployeesEmployeeIdSelfserviceHandler = defineHandler({
  param: z.object({ employeeId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersFunctionsFunctionIdHandler = defineHandler({
  param: z.object({ functionId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersFunctionsFunctionIdHandler = defineHandler({
  param: z.object({ functionId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const getProvidersEmployersLastmodifiedversionnumbersHandler = defineHandler({
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersLeavePoliciesAgebasedleaveAgeBasedLeaveIdHandler = defineHandler({
  param: z.object({ ageBasedLeaveId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersLeavePoliciesAgebasedleaveAgeBasedLeaveIdHandler = defineHandler({
  param: z.object({ ageBasedLeaveId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersLeavePoliciesAgebasedleaveAgeBasedLeaveIdHandler =
  defineHandler({
    param: z.object({ ageBasedLeaveId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersLeavePoliciesWagebasedleaveWageBasedLeaveIdHandler =
  defineHandler({
    param: z.object({ wageBasedLeaveId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersLeavePoliciesWagebasedleaveWageBasedLeaveIdHandler =
  defineHandler({
    param: z.object({ wageBasedLeaveId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersLeavePoliciesWagebasedleaveWageBasedLeaveIdHandler =
  defineHandler({
    param: z.object({ wageBasedLeaveId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersLeavePoliciesYearsofservicebasedleaveYearsOfServiceBasedLeaveIdHandler =
  defineHandler({
    param: z.object({ yearsOfServiceBasedLeaveId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersLeavePoliciesYearsofservicebasedleaveYearsOfServiceBasedLeaveIdHandler =
  defineHandler({
    param: z.object({ yearsOfServiceBasedLeaveId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersLeavePoliciesYearsofservicebasedleaveYearsOfServiceBasedLeaveIdHandler =
  defineHandler({
    param: z.object({ yearsOfServiceBasedLeaveId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersLeavePoliciesLeavePolicyIdHandler = defineHandler({
  param: z.object({ leavePolicyId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersLeavePoliciesLeavePolicyIdHandler = defineHandler({
  param: z.object({ leavePolicyId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersLeavePoliciesLeavePolicyIdHandler = defineHandler({
  param: z.object({ leavePolicyId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersEmployersLeavePoliciesLeavePolicyIdAgebasedleaveHandler = defineHandler({
  param: z.object({ leavePolicyId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersLeavePoliciesLeavePolicyIdAgebasedleaveHandler = defineHandler({
  param: z.object({ leavePolicyId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersLeavePoliciesLeavePolicyIdWagebasedleaveHandler = defineHandler({
  param: z.object({ leavePolicyId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersLeavePoliciesLeavePolicyIdWagebasedleaveHandler = defineHandler({
  param: z.object({ leavePolicyId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersLeavePoliciesLeavePolicyIdYearsofservicebasedleaveHandler =
  defineHandler({
    param: z.object({ leavePolicyId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersLeavePoliciesLeavePolicyIdYearsofservicebasedleaveHandler =
  defineHandler({
    param: z.object({ leavePolicyId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersLeavepoliciesLeavePolicyIdEmploymentsHandler = defineHandler({
  param: z.object({ leavePolicyId: z.uuid() }),
  query: z.object({
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const patchProvidersEmployersLeavepoliciesLeavePolicyIdEmploymentsHandler = defineHandler({
  param: z.object({ leavePolicyId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
  json: z.array(
    z.object({
      action: z
        .enum(['link', 'unlink'])
        .meta({ description: 'The action to perform.', readOnly: false }),
      id: z
        .uuid()
        .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
        .meta({
          description: 'The unique identifier (GUID/UUID) of the employment',
          examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
          readOnly: false,
        }),
    }),
  ),
})

export const getProvidersEmployersMinimizedHandler = defineHandler({
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersNotesNoteIdHandler = defineHandler({
  param: z.object({ noteId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersNotesNoteIdHandler = defineHandler({
  param: z.object({ noteId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersNotesNoteIdHandler = defineHandler({
  param: z.object({ noteId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const patchProvidersEmployersNotificationsHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
  json: z.array(
    z.object({
      action: z
        .literal('markAsRead')
        .meta({ description: 'The action to perform on the notification', readOnly: false }),
      id: z
        .uuid()
        .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
        .meta({
          description: 'The unique identifier of an object (GUID/UUID)',
          examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
          readOnly: false,
        }),
    }),
  ),
})

export const patchProvidersEmployersPayrollAdministrationsPayrollAdministrationIdMdvNotificationsHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsApgpensiondeclarationsApgPensionDeclarationIdHandler =
  defineHandler({
    param: z.object({ apgPensionDeclarationId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const patchProvidersEmployersPayrolladministrationsApgpensiondeclarationsApgPensionDeclarationIdHandler =
  defineHandler({
    param: z.object({ apgPensionDeclarationId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
    json: z
      .looseObject({
        action: z
          .enum(['confirm', 'cancel'])
          .meta({
            description: 'The action to perform on the apg pensiondeclaration',
            readOnly: false,
          }),
      })
      .refine((val) => ['id'].every((key) => key in val)),
  })

export const getProvidersEmployersPayrolladministrationsApgpensiondeclarationsApgPensionDeclarationIdMessageHandler =
  defineHandler({
    param: z.object({ apgPensionDeclarationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsApgpensiondeclarationsApgPensionDeclarationIdOverviewHandler =
  defineHandler({
    param: z.object({ apgPensionDeclarationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdHandler =
  defineHandler({
    param: z.object({ journalrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const patchProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdHandler =
  defineHandler({
    param: z.object({ journalrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdDownloadHandler =
  defineHandler({
    param: z.object({ journalrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdErrorsHandler =
  defineHandler({
    param: z.object({ journalrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdExportAuditTrailHandler =
  defineHandler({
    param: z.object({ journalrunId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdResultsHandler =
  defineHandler({
    param: z.object({ journalrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdRunoverviewHandler =
  defineHandler({
    param: z.object({ journalrunId: z.uuid() }),
    query: z.object({
      reportJournalNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      reportVoucherNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      reportDescription: z.string().exactOptional(),
      reportYear: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      reportPeriodNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      reportDate: z.iso.date(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdRunoverviewperemploymentHandler =
  defineHandler({
    param: z.object({ journalrunId: z.uuid() }),
    query: z.object({
      reportJournalNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      reportVoucherNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      reportDescription: z.string().exactOptional(),
      reportYear: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      reportPeriodNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      reportDate: z.iso.date(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdSendHandler =
  defineHandler({
    param: z.object({ journalrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const patchProvidersEmployersPayrolladministrationsPayrollrunsHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
  json: z.array(
    z.object({
      action: z
        .enum(['confirm', 'cancel'])
        .meta({ description: 'The action to perform on the payroll run', readOnly: false }),
      id: z
        .uuid()
        .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
        .meta({
          description: 'The unique identifier (GUID/UUID) of the payroll run.',
          examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
          readOnly: false,
        }),
    }),
  ),
})

export const getProvidersEmployersPayrolladministrationsPayrollrunsNotesNoteIdHandler =
  defineHandler({
    param: z.object({ noteId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersPayrolladministrationsPayrollrunsNotesNoteIdHandler =
  defineHandler({
    param: z.object({ noteId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersPayrolladministrationsPayrollrunsNotesNoteIdHandler =
  defineHandler({
    param: z.object({ noteId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsSepafilesSepafileIdHandler =
  defineHandler({
    param: z.object({ sepafileId: z.uuid() }),
    query: z.object({
      paymentType: z.enum(['Other', 'Salary']).default('Salary').exactOptional(),
      batchBooking: z
        .enum(['BtchBookgExclude', 'BtchBookgTrue', 'BtchBookgFalse'])
        .default('BtchBookgExclude')
        .exactOptional(),
      requestedExecutionDate: z.iso.date(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdHandler =
  defineHandler({
    param: z.object({ payrollrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdBalanceSheetHandler =
  defineHandler({
    param: z.object({ payrollrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdDefaultsetHandler =
  defineHandler({
    param: z.object({ payrollrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdErrorsandwarningsHandler =
  defineHandler({
    param: z.object({ payrollrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdJournalentriesperdistributionunitoverviewsHandler =
  defineHandler({
    param: z.object({ payrollrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdNotesHandler =
  defineHandler({
    param: z.object({ payrollrunId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdNotesHandler =
  defineHandler({
    param: z.object({ payrollrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdPaymentoverviewsHandler =
  defineHandler({
    param: z.object({ payrollrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdPayrollcontrolregisterHandler =
  defineHandler({
    param: z.object({ payrollrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdPayslipsHandler =
  defineHandler({
    param: z.object({ payrollrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdResultsHandler =
  defineHandler({
    param: z.object({ payrollrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdRunoverviewsHandler =
  defineHandler({
    param: z.object({ payrollrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdSepafilesHandler =
  defineHandler({
    param: z.object({ payrollrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdTotalsepafileHandler =
  defineHandler({
    param: z.object({ payrollrunId: z.uuid() }),
    query: z.object({
      paymentType: z.enum(['Other', 'Salary']).default('Salary').exactOptional(),
      batchBooking: z
        .enum(['BtchBookgExclude', 'BtchBookgTrue', 'BtchBookgFalse'])
        .default('BtchBookgExclude')
        .exactOptional(),
      requestedExecutionDate: z.iso.date(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdUndoHandler =
  defineHandler({
    param: z.object({ payrollrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdWagesheetsHandler =
  defineHandler({
    param: z.object({ payrollrunId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const patchProvidersEmployersPayrolladministrationsPayrolltaxreturnsHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
  json: z.array(
    z.object({
      action: z
        .enum(['confirm', 'cancel'])
        .meta({ description: 'The action to perform on the payroll tax return', readOnly: false }),
      id: z
        .uuid()
        .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
        .meta({
          description: 'The unique identifier of an object (GUID/UUID)',
          examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
          readOnly: false,
        }),
    }),
  ),
})

export const patchProvidersEmployersPayrolladministrationsPayrolltaxreturnsMessageReferenceHandler =
  defineHandler({
    param: z.object({ messageReference: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
    json: z.object({
      action: z
        .enum(['confirm', 'cancel'])
        .meta({ description: 'The action to perform on the payroll tax return', readOnly: false }),
    }),
  })

export const postProvidersEmployersPayrolladministrationsPayrolltaxreturnsMessageReferenceSendresponsemessagebymessagereferenceHandler =
  defineHandler({
    param: z.object({ messageReference: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
    json: z.object({
      responseMessageFile: z
        .string()
        .meta({
          description: 'base64 encoded xml file of the response message',
          examples: [
            'PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iSVNPLTg4NTktMSI/Pgo8UmVzcG9uc2VtZXNzYWdlIHZlcnNpb249IjIwMDYuMSI+Cgk8SWRlbnRpZmljYXRpb24+CgkJPE1lc3NhZ2VJZD5BLWVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWQ+CgkJPFJlZmVyc1RvTWVzc2FnZUlkPlZTUDAwMTAwMTE4MzcyMkwwNDAwMDAwMTIwMTIzNDwvUmVmZXJzVG9NZXNzYWdlSWQ+CgkJPE1lc3NhZ2VJZEJkPmVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWRCZD4KCQk8RGF0dW1UaWpkT250dmFuZ3N0PjIwMjAtMDEtMThUMTY6MDY6MzlaPC9EYXR1bVRpamRPbnR2YW5nc3Q+CgkJPFJlc3BvbnNlVHlwZT5hY2tub3dsZWRnZW1lbnQ8L1Jlc3BvbnNlVHlwZT4KCTwvSWRlbnRpZmljYXRpb24+CjwvUmVzcG9uc2VtZXNzYWdlPgo',
          ],
          readOnly: false,
        })
        .exactOptional(),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdHandler =
  defineHandler({
    param: z.object({ payrolltaxreturnId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdIdealHandler =
  defineHandler({
    param: z.object({ payrolltaxreturnId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdIdealPaymentStatusHandler =
  defineHandler({
    param: z.object({ payrolltaxreturnId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdMessageHandler =
  defineHandler({
    param: z.object({ payrolltaxreturnId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdOverviewHandler =
  defineHandler({
    param: z.object({ payrolltaxreturnId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdSendresponsemessageHandler =
  defineHandler({
    param: z.object({ payrolltaxreturnId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
    json: z.object({
      responseMessageFile: z
        .string()
        .meta({
          description: 'base64 encoded xml file of the response message',
          examples: [
            'PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iSVNPLTg4NTktMSI/Pgo8UmVzcG9uc2VtZXNzYWdlIHZlcnNpb249IjIwMDYuMSI+Cgk8SWRlbnRpZmljYXRpb24+CgkJPE1lc3NhZ2VJZD5BLWVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWQ+CgkJPFJlZmVyc1RvTWVzc2FnZUlkPlZTUDAwMTAwMTE4MzcyMkwwNDAwMDAwMTIwMTIzNDwvUmVmZXJzVG9NZXNzYWdlSWQ+CgkJPE1lc3NhZ2VJZEJkPmVmMmJmMTQwMjMxYzExZTA4MWM5MGE5ZTA0MGIxMjM0PC9NZXNzYWdlSWRCZD4KCQk8RGF0dW1UaWpkT250dmFuZ3N0PjIwMjAtMDEtMThUMTY6MDY6MzlaPC9EYXR1bVRpamRPbnR2YW5nc3Q+CgkJPFJlc3BvbnNlVHlwZT5hY2tub3dsZWRnZW1lbnQ8L1Jlc3BvbnNlVHlwZT4KCTwvSWRlbnRpZmljYXRpb24+CjwvUmVzcG9uc2VtZXNzYWdlPgo',
          ],
          readOnly: false,
        })
        .exactOptional(),
    }),
  })

export const getProvidersEmployersPayrolladministrationsUpapensiondeclarationsUpaPensionDeclarationIdHandler =
  defineHandler({
    param: z.object({ upaPensionDeclarationId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const patchProvidersEmployersPayrolladministrationsUpapensiondeclarationsUpaPensionDeclarationIdHandler =
  defineHandler({
    param: z.object({ upaPensionDeclarationId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
    json: z
      .looseObject({
        action: z
          .enum(['confirm', 'cancel'])
          .meta({
            description: 'The action to perform on the upa pensiondeclaration',
            readOnly: false,
          }),
      })
      .refine((val) => ['id'].every((key) => key in val)),
  })

export const getProvidersEmployersPayrolladministrationsUpapensiondeclarationsUpaPensionDeclarationIdMessageHandler =
  defineHandler({
    param: z.object({ upaPensionDeclarationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAccumulatedbasicjournalresultsreportHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    query: z.object({
      reportType: z.enum(['nonAggregated', 'aggregatedPerGeneralLedgerAccount']),
      groupingType: z.enum(['perPeriod', 'perDistributionUnit', 'perPeriodPerDistributionUnit']),
      startPeriod: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
      endPeriod: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/pdf'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAccumulationsandbalancesreportHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    query: z.object({
      reportType: z.enum([
        'baseForCalculationBalancesAtStartOfYear',
        'leaveBalancesAtStartOfYear',
        'leaveAccrualWithinYear',
      ]),
      reportYear: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      includeEmploymentsThatEndedBeforeStartOfTheYear: z.stringbool().exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/pdf'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAnnualpayrolltaxreturnreportHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    query: z.object({
      reportYear: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAnnualwagesheetreportHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    query: z.object({
      reportYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      startPeriod: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      endPeriod: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/pdf'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdApgpensiondeclarationsHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdApgpensiondeclarationsInitiateHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAttachmentsofearningsreportHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    query: z.object({
      reportYear: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/pdf'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAuditTrailPayrollPeriodDataHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    query: z.object({
      startDate: z
        .string()
        .regex(/date/)
        .meta({ examples: ['2020-08-01'] }),
      endDate: z
        .string()
        .regex(/date/)
        .meta({ examples: ['2020-08-31'] }),
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAvailablepayrollcomponentsetsHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdDeviatingpremiumswabHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    query: z.object({
      reportYear: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/pdf'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdEmploymentPayrollDataAuditTrailHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    query: z.object({
      startDate: z
        .string()
        .regex(/date/)
        .meta({ examples: ['2020-08-01'] }),
      endDate: z
        .string()
        .regex(/date/)
        .meta({ examples: ['2020-08-31'] }),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdJournalrunsHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdJournalrunsInitiateHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollPeriodDataAuditTrailHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    query: z.object({
      startDate: z
        .string()
        .regex(/date/)
        .meta({ examples: ['2020-08-01'] }),
      endDate: z
        .string()
        .regex(/date/)
        .meta({ examples: ['2020-08-31'] }),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollPeriodsPayrollPeriodIdPayrollperioddataHandler =
  defineHandler({
    param: z.object({
      payrollAdministrationId: z.uuid(),
      payrollPeriodId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    query: z.object({
      payslipType: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      payrollComponentSet: z.uuid().exactOptional(),
      payrollComponentCategory: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrolladministrationsettingsreportHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    query: z.object({
      reportYear: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollcomponentsYearYearHandler =
  defineHandler({
    param: z.object({
      payrollAdministrationId: z.uuid(),
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [2018] }),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsCompareHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    query: z.object({
      payrollPeriodId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsInitialiseHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsMinimizedHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsPayrollPeriodIdPayrollresultsHandler =
  defineHandler({
    param: z.object({
      payrollAdministrationId: z.uuid(),
      payrollPeriodId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    query: z.object({
      payrollComponents: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .meta({ examples: ['70,151,12'] })
        .exactOptional(),
      payrollComponentSet: z.uuid().exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollprocessoverviewHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    query: z.object({
      payrollPeriodIdStart: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      payrollPeriodIdEnd: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollrunsHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollrunsInitiateHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollrunsPeriodIdInitiationvaluesHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.string(), periodId: z.string() }),
    query: z.object({
      payrollrunId: z.uuid(),
      payrollPeriodId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrolltaxreturnsHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrolltaxreturnsInitiateHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrolltaxreturnsPayrolltaxreturnIdSepafileHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid(), payrolltaxreturnId: z.uuid() }),
    query: z.object({ requestedExecutionDate: z.iso.date() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdPeriodreadyforpayrollHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdUpapensiondeclarationsHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdUpapensiondeclarationsInitiateHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdYearendstatementsHandler =
  defineHandler({
    param: z.object({ payrollAdministrationId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdYearendstatementsYearHandler =
  defineHandler({
    param: z.object({
      payrollAdministrationId: z.uuid(),
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [2018] }),
    }),
    query: z.object({ includeEmployeeSelfService: z.stringbool().exactOptional() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersUsersDownloadrequestsHandler = defineHandler({
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersUsersDownloadrequestsHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersUsersDownloadrequestsDownloadRequestIdHandler = defineHandler({
  param: z.object({ downloadRequestId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const deleteProvidersEmployersUsersDownloadrequestsDownloadRequestIdHandler = defineHandler({
  param: z.object({ downloadRequestId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersEmployersUsersDownloadrequestsDownloadRequestIdFileHandler = defineHandler(
  {
    param: z.object({ downloadRequestId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  },
)

export const getProvidersEmployersUsersEmployerUserIdConfiguredexternaltenantHandler =
  defineHandler({
    param: z.object({ employerUserId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const patchProvidersEmployersUsersEmployerUserIdConfiguredexternaltenantHandler =
  defineHandler({
    param: z.object({ employerUserId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const deleteProvidersEmployersUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const patchProvidersEmployersUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersUsersUserIdEmployersHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersUsersUserIdIntegrationsHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersUsersUserIdIntegrationsApplicationIdHandler = defineHandler({
  param: z.object({ userId: z.uuid(), applicationId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const deleteProvidersEmployersUsersUserIdIntegrationsApplicationIdHandler = defineHandler({
  param: z.object({ userId: z.uuid(), applicationId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersEmployersUsersUserIdIntegrationsApplicationIdLogoHandler = defineHandler({
  param: z.object({ applicationId: z.uuid(), userId: z.string() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersUsersUserIdNotificationsettingsHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const patchProvidersEmployersUsersUserIdNotificationsettingsHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({ workflowId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({ workflowId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersWorkflowsWorkflowIdTransitionHandler = defineHandler({
  param: z.object({ workflowId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersEmployersWorkflowtriggermappingsWorkflowTriggerMappingIdHandler =
  defineHandler({
    param: z.object({ workflowTriggerMappingId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersWorkflowtriggermappingsWorkflowTriggerMappingIdHandler =
  defineHandler({
    param: z.object({ workflowTriggerMappingId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const deleteProvidersEmployersWorkflowtriggermappingsWorkflowTriggerMappingIdHandler =
  defineHandler({
    param: z.object({ workflowTriggerMappingId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  })

export const getProvidersEmployersEmployerIdHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEmployerIdHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const getProvidersEmployersEmployerIdActualorganizationalentitiesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    referenceDate: z.iso
      .date()
      .meta({ examples: ['2022-01-01'] })
      .exactOptional(),
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdActualwagesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    referenceDate: z.iso
      .date()
      .meta({ examples: ['2022-01-01'] })
      .exactOptional(),
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdActualworkinghoursHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    referenceDate: z.iso
      .date()
      .meta({ examples: ['2022-01-01'] })
      .exactOptional(),
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdAdministrationsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdAnnouncementsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdApplicationsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdApplicationsApplicationIdUsersHandler = defineHandler({
  param: z.object({ employerId: z.uuid(), applicationId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdAssessmentsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdAssignedworkflowsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdAuditTrailEmployeeDataHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    startDate: z
      .string()
      .regex(/date/)
      .meta({ examples: ['2020-08-01'] }),
    endDate: z
      .string()
      .regex(/date/)
      .meta({ examples: ['2020-08-31'] }),
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdAuthorizationsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdBenefitinkindtypesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdBenefitinkindtypesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdBillableitemsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdConceptemployeesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdConceptemployeesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdConceptemployeesSelfserviceHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdContractcodesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdContractcodesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdCustomfieldsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdCustomfieldsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdCustomholidaysHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdCustomholidaysHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdDashboardHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdDashboardLicensesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEmployerIdDashboardLicensesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const getProvidersEmployersEmployerIdDatanewbusinesstokenHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdDepartmentsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdDepartmentsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdDocumentsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdDocumentsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdDocumentsAuthorizationsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEmployerIdDocumentsAuthorizationsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
  json: z.array(
    z.object({
      canWrite: z
        .object({
          departmentManager: z
            .boolean()
            .meta({ examples: [false], readOnly: false })
            .exactOptional(),
          employee: z
            .boolean()
            .meta({ examples: [false], readOnly: false })
            .exactOptional(),
          employer: z
            .boolean()
            .meta({ examples: [false], readOnly: false })
            .exactOptional(),
          provider: z
            .boolean()
            .meta({ examples: [true], readOnly: false })
            .exactOptional(),
        })
        .meta({
          description: 'This object describes the authorization per category for each role.\n',
        })
        .exactOptional(),
      category: z
        .string()
        .meta({ description: 'The category\n', examples: ['Arbeidsovereenkomst'], readOnly: false })
        .exactOptional(),
      isAuthorizaionEditRestricted: z
        .boolean()
        .meta({
          description:
            'Indicates whether the authorizations of the category can be edited or not.\n',
          readOnly: true,
        })
        .exactOptional(),
      isTemplate: z
        .boolean()
        .meta({ description: 'Indicates whether the category is a template.\n', readOnly: true })
        .exactOptional(),
    }),
  ),
})

export const deleteProvidersEmployersEmployerIdDocumentsCompletedossierHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const postProvidersEmployersEmployerIdDocumentsCompletedossierInitiateHandler =
  defineHandler({
    param: z.object({ employerId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployerIdDocumentsDocumentIdHandler = defineHandler({
  param: z.object({ employerId: z.uuid(), documentId: z.string() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
  }),
})

export const putProvidersEmployersEmployerIdDocumentsDocumentIdHandler = defineHandler({
  param: z.object({ employerId: z.uuid(), documentId: z.string() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const deleteProvidersEmployersEmployerIdDocumentsDocumentIdHandler = defineHandler({
  param: z.object({ employerId: z.uuid(), documentId: z.string() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersEmployersEmployerIdDocumentsDocumentIdAudittrailHandler = defineHandler({
  param: z.object({ documentId: z.string(), employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdDocumenttemplatesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdDocumenttemplatesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdDocumenttemplatesDocumentIdHandler = defineHandler({
  param: z.object({ employerId: z.uuid(), documentId: z.string() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
  }),
})

export const putProvidersEmployersEmployerIdDocumenttemplatesDocumentIdHandler = defineHandler({
  param: z.object({ employerId: z.uuid(), documentId: z.string() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const deleteProvidersEmployersEmployerIdDocumenttemplatesDocumentIdHandler = defineHandler({
  param: z.object({ employerId: z.uuid(), documentId: z.string() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const postProvidersEmployersEmployerIdDocumenttemplatesDocumentIdGeneratedocumentsHandler =
  defineHandler({
    param: z.object({ employerId: z.uuid(), documentId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployerIdEducationfurtherindicationsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdEducationfurtherindicationsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdEducationtypesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdEducationtypesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdEmailidentitiesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdEmailidentitiesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdEmailidentitiesVerifyHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdEmailtemplatesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdEmailtemplatesEmailTemplateIdHandler = defineHandler({
  param: z.object({ employerId: z.uuid(), emailTemplateId: z.string() }),
  query: z.object({
    emailtemplateId: z.uuid(),
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEmployerIdEmailtemplatesEmailTemplateIdHandler = defineHandler({
  param: z.object({ employerId: z.string(), emailTemplateId: z.string() }),
  query: z.object({ emailtemplateId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteProvidersEmployersEmployerIdEmailtemplatesEmailTemplateIdHandler = defineHandler(
  {
    param: z.object({ employerId: z.string(), emailTemplateId: z.string() }),
    query: z.object({ emailtemplateId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
    response: z.intersection(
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
                    .meta({ description: 'Identifying code for the message', examples: [12] })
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
                    .meta({ description: 'An array that can contain additional information' })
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
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  },
)

export const getProvidersEmployersEmployerIdEmployeesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'x-reportinput': z.string().exactOptional(),
  }),
})

export const getProvidersEmployersEmployerIdEmployeesActualpartnersHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    referenceDate: z.iso
      .date()
      .meta({ examples: ['2022-01-01'] })
      .exactOptional(),
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdEmployeesChildrenHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    referenceDate: z.iso
      .date()
      .meta({ examples: ['2022-01-01'] })
      .exactOptional(),
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdEmployeesContactsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    referenceDate: z.iso
      .date()
      .meta({ examples: ['2022-01-01'] })
      .exactOptional(),
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdEmployeesEmploymentsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdEmployeesEmploymentsWageProposalsHandler =
  defineHandler({
    param: z.object({ employerId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsActualbenefitsanddeductionsHandler =
  defineHandler({
    param: z.object({ employerId: z.uuid() }),
    query: z.object({
      referenceDate: z.iso
        .date()
        .meta({ examples: ['2022-01-01'] })
        .exactOptional(),
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const postProvidersEmployersEmployerIdEmployeesEmploymentsBenefitsanddeductionsHandler =
  defineHandler({
    param: z.object({ employerId: z.uuid() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsCalendarAbsencesHandler =
  defineHandler({
    param: z.object({ employerId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
      startDate: z.iso.date(),
      endDate: z.iso.date(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsCalendarAvailablehoursHandler =
  defineHandler({
    param: z.object({ employerId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
      startDate: z.iso.date(),
      endDate: z.iso.date(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsCalendarLeaveHandler =
  defineHandler({
    param: z.object({ employerId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
      startDate: z.iso.date(),
      endDate: z.iso.date(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsCalendarLeaverequestsHandler =
  defineHandler({
    param: z.object({ employerId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
      startDate: z.iso.date(),
      endDate: z.iso.date(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsComprehensiveHandler =
  defineHandler({
    param: z.object({ employerId: z.uuid() }),
    query: z.object({
      referenceDate: z.iso
        .date()
        .meta({ examples: ['2022-01-01'] })
        .exactOptional(),
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsDeclarationsHandler = defineHandler(
  {
    param: z.object({ employerId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  },
)

export const getProvidersEmployersEmployerIdEmployeesEmploymentsDeclarationsWithattachmentHandler =
  defineHandler({
    param: z.object({ employerId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsLastmodifiedversionnumbersHandler =
  defineHandler({
    param: z.object({ employerId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsLeaverequestsHandler =
  defineHandler({
    param: z.object({ employerId: z.uuid() }),
    query: z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsMinimizedHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdEmployeesEmploymentsWagesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdEmployeesSelfserviceHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const patchProvidersEmployersEmployerIdEmployeesSelfserviceHandler = defineHandler({
  param: z.object({ employerId: z.string() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdEmploymenttemplatesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdExternaltenantsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdFunctionsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdFunctionsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdLeaveHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdLeaveProposedleavehoursHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    startDate: z
      .string()
      .regex(/date/)
      .meta({ examples: ['2022-08-01'] })
      .exactOptional(),
    endDate: z
      .string()
      .regex(/date/)
      .meta({ examples: ['2022-08-07'] })
      .exactOptional(),
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdLeavePoliciesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdLeavePoliciesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const patchProvidersEmployersEmployerIdLeavePoliciesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdLeavebalancesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    referenceDate: z.iso
      .date()
      .meta({ examples: ['2020-12-31'] })
      .exactOptional(),
    leaveType: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ examples: [[1, 15, 99]] }),
        ),
      )
      .exactOptional(),
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdLeavebalancesGroupedHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    referenceDate: z.iso
      .date()
      .meta({ examples: ['2020-12-31'] })
      .exactOptional(),
    leaveType: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ examples: [[1, 15, 99]] }),
        ),
      )
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
    groupBy: z.enum(['Department', 'Function']),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdLeavetypesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdLeavetypesLeaveTypeIdHandler = defineHandler({
  param: z.object({ leaveTypeId: z.uuid(), employerId: z.string() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putProvidersEmployersEmployerIdLeavetypesLeaveTypeIdHandler = defineHandler({
  param: z.object({ leaveTypeId: z.uuid(), employerId: z.string() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const getProvidersEmployersEmployerIdLogoHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdLogoHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const deleteProvidersEmployersEmployerIdLogoHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getProvidersEmployersEmployerIdLogoVersionHandler = defineHandler({
  param: z.object({ employerId: z.uuid(), version: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdModulesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdNationalholidaysHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdNationalholidaysNationalHolidayIdHandler =
  defineHandler({
    param: z.object({ nationalHolidayId: z.uuid(), employerId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  })

export const putProvidersEmployersEmployerIdNationalholidaysNationalHolidayIdHandler =
  defineHandler({
    param: z.object({ nationalHolidayId: z.uuid(), employerId: z.string() }),
    header: z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      'if-match': z.string().exactOptional(),
    }),
  })

export const getProvidersEmployersEmployerIdNotesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdNotesHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdNotificationsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdPayrolladministrationsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdProformaHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdProformaInitializeHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdProviderlogoHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdProviderlogoVersionHandler = defineHandler({
  param: z.object({ employerId: z.uuid(), version: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdUseraccessibledepartmentsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdUsersHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdUsersHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdUsersDepartmentsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdUsersInviteHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdUsersLinkHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdUsersUserIdAuthorizationsHandler = defineHandler({
  param: z.object({ employerId: z.uuid(), userId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const patchProvidersEmployersEmployerIdUsersUserIdAuthorizationsHandler = defineHandler({
  param: z.object({ employerId: z.uuid(), userId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const patchProvidersEmployersEmployerIdUsersUserIdDepartmentsHandler = defineHandler({
  param: z.object({ employerId: z.uuid(), userId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
  json: z.array(
    z.object({
      action: z
        .enum(['link', 'unlink'])
        .meta({ description: 'The action to perform.', readOnly: false })
        .exactOptional(),
      departmentId: z
        .uuid()
        .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
        .meta({
          description: 'The unique identifier (GUID/UUID) of the department',
          examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
          readOnly: false,
        })
        .exactOptional(),
      hasAccessToSubDepartments: z
        .boolean()
        .meta({
          description:
            'Indicates whether the user will have access to departments that are configured as sub-departments of the selected department.',
          examples: [false],
          readOnly: false,
        })
        .exactOptional(),
    }),
  ),
})

export const getProvidersEmployersEmployerIdWorkflowsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersEmployersEmployerIdWorkflowtriggermappingsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersEmployersEmployerIdWorkflowtriggermappingsHandler = defineHandler({
  param: z.object({ employerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersLeavePoliciesLeavePolicyIdHandler = defineHandler({
  param: z.object({ leavePolicyId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersLeavePoliciesLeavePolicyIdAgebasedleaveHandler = defineHandler({
  param: z.object({ leavePolicyId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersLeavePoliciesLeavePolicyIdWagebasedleaveHandler = defineHandler({
  param: z.object({ leavePolicyId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersLeavePoliciesLeavePolicyIdYearsofservicebasedleaveHandler = defineHandler({
  param: z.object({ leavePolicyId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersNotificationsetsNotificationSetIdHandler = defineHandler({
  param: z.object({ notificationSetId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersUsersProviderUserIdConfiguredexternaltenantHandler = defineHandler({
  param: z.object({ providerUserId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const patchProvidersUsersProviderUserIdConfiguredexternaltenantHandler = defineHandler({
  param: z.object({ providerUserId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersProviderIdApplicationsetsHandler = defineHandler({
  param: z.object({ providerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersProviderIdApplicationsetsHandler = defineHandler({
  param: z.object({ providerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersProviderIdAuthorizationsHandler = defineHandler({
  param: z.object({ providerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersProviderIdAuthorizationsetsHandler = defineHandler({
  param: z.object({ providerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersProviderIdBillableitemsHandler = defineHandler({
  param: z.object({ providerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersProviderIdEmailidentitiesHandler = defineHandler({
  param: z.object({ providerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersProviderIdEmailidentitiesHandler = defineHandler({
  param: z.object({ providerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersProviderIdEmailidentitiesVerifyHandler = defineHandler({
  param: z.object({ providerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersProviderIdEmailtemplatesHandler = defineHandler({
  param: z.object({ providerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersProviderIdEmailtemplatesEmailTemplateIdHandler = defineHandler({
  param: z.object({ providerId: z.uuid(), emailTemplateId: z.string() }),
  query: z.object({
    emailtemplateId: z.uuid(),
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postProvidersProviderIdEmployersHandler = defineHandler({
  param: z.object({ providerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersProviderIdExternaltenantsHandler = defineHandler({
  param: z.object({ providerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersProviderIdLeavePoliciesHandler = defineHandler({
  param: z.object({ providerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersProviderIdLogoHandler = defineHandler({
  param: z.object({ providerId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersProviderIdLogoVersionHandler = defineHandler({
  param: z.object({ providerId: z.uuid(), version: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersProviderIdNotificationsetsHandler = defineHandler({
  param: z.object({ providerId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getProvidersProviderIdPayrollprocessstatusHandler = defineHandler({
  param: z.object({ providerId: z.uuid() }),
  query: z.object({
    payrollPeriodId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getQwoaterEmployersHandler = defineHandler({
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getRdwservicesAdditionaltaxliabilityHandler = defineHandler({
  query: z.object({ licensePlateNumber: z.string() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getUserHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putUserHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getUserFiltersettingsEmployerIdHandler = defineHandler({
  param: z.object({ employerId: z.string() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const putUserFiltersettingsEmployerIdHandler = defineHandler({
  param: z.object({ employerId: z.string() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getUserPhotoHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postUserPhotoHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const deleteUserPhotoHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const putUsersApplicationsetsApplicationSetIdHandler = defineHandler({
  param: z.object({ applicationSetId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
})

export const deleteUsersApplicationsetsApplicationSetIdHandler = defineHandler({
  param: z.object({ applicationSetId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    'if-match': z.string().exactOptional(),
  }),
  response: z.intersection(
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
                  .meta({ description: 'Identifying code for the message', examples: [12] })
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
                  .meta({ description: 'An array that can contain additional information' })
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
          description: 'a broken business rule indacateds that the given payload is not valide',
        }),
    ),
    z.object({ content: z.object({}).exactOptional() }),
  ),
})

export const getUsersInitiatedworkflowsHandler = defineHandler({
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getUsersIntegrationsHandler = defineHandler({
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getUsersUserIdApplicationsetsHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const postUsersUserIdApplicationsetsHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getUsersUserIdYourcampusurlHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getWageprojectionCladataCollectiveLaborAgreementIdHandler = defineHandler({
  param: z.object({ collectiveLaborAgreementId: z.uuid() }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})

export const getWageprojectionCollectivelaboragreementsHandler = defineHandler({
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
      .exactOptional(),
    orderBy: z
      .string()
      .regex(/^-?\w+(,-?\w+)*$/)
      .meta({ examples: ['-companyName,address.houseNumber'] })
      .exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [2] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(250)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z
      .string()
      .regex(/^Bearer\s[\w-]+$/)
      .meta({ examples: ['Bearer <TOKEN>'] }),
    accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
  }),
})
