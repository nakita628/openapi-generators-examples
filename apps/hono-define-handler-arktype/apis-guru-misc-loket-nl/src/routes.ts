import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getAchmeainsurancecontractsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getAchmeainsurancecontractsAchmeaInsuranceContractIdInsuredwagecalculationpercentagesHandler =
  defineHandler({
    param: { '~standard': type({ achmeaInsuranceContractId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getAowDateHandler = defineHandler({
  query: {
    '~standard': type({
      dateOfBirth: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getApplicationsApplicationIdAuthorizationsHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getApplicationsApplicationIdLogoHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getChamberofcommerceChamberOfCommerceNumberCompanyinformationHandler = defineHandler({
  param: { '~standard': type({ chamberOfCommerceNumber: 'string' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getDatanewbusinessFunctionsHandler = defineHandler({
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getDatanewbusinessTokenHandler = defineHandler({
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getLocationservicesAddressHandler = defineHandler({
  query: {
    '~standard': type({
      postalCode: 'string',
      houseNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersApplicationsetsApplicationSetIdHandler = defineHandler({
  param: { '~standard': type({ applicationSetId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersApplicationsetsApplicationSetIdHandler = defineHandler({
  param: { '~standard': type({ applicationSetId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersAuthorizationsetsAuthorizationsetidHandler = defineHandler({
  param: { '~standard': type({ authorizationsetid: 'string' })['~standard'] },
  query: { '~standard': type({ authorizationSetId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const deleteProvidersEmailidentitiesEmailIdentityIdHandler = defineHandler({
  param: { '~standard': type({ emailIdentityId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const postProvidersEmailidentitiesEmailIdentityIdSendtestemailHandler = defineHandler({
  param: { '~standard': type({ emailIdentityId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const patchProvidersEmployersAnnouncementsHandler = defineHandler({
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(
      type({
        action: type("'markAsRead'").describe('The action to perform on the announcement'),
        id: type('string.uuid')
          .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
          .describe('The unique identifier of an object (GUID/UUID)'),
      }),
    ).array()['~standard'],
  },
})

export const getProvidersEmployersBenefitinkindtypesBenefitInKindTypeIdHandler = defineHandler({
  param: { '~standard': type({ benefitInKindTypeId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersBenefitinkindtypesBenefitInKindTypeIdHandler = defineHandler({
  param: { '~standard': type({ benefitInKindTypeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersBenefitinkindtypesBenefitInKindTypeIdHandler = defineHandler({
  param: { '~standard': type({ benefitInKindTypeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const patchProvidersEmployersConceptemployeesImportPayrollAdministrationIdHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string' })['~standard'] },
    query: { '~standard': type({ conceptEmployeeId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
    form: { '~standard': type('File')['~standard'] },
  })

export const getProvidersEmployersConceptemployeesMetadataPayrollAdministrationPayrollAdministrationIdPayScalePayscaleKeyPaygradePaygradeKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        payrollAdministrationId: 'string.uuid',
        payscaleKey: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paygradeKey: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersConceptemployeesMinimizedConceptEmployeeIdHandler = defineHandler(
  {
    param: { '~standard': type({ conceptEmployeeId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  },
)

export const putProvidersEmployersConceptemployeesMinimizedConceptEmployeeIdHandler = defineHandler(
  {
    param: { '~standard': type({ conceptEmployeeId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  },
)

export const getProvidersEmployersConceptemployeesConceptEmployeeIdHandler = defineHandler({
  param: { '~standard': type({ conceptEmployeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersConceptemployeesConceptEmployeeIdHandler = defineHandler({
  param: { '~standard': type({ conceptEmployeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersConceptemployeesConceptEmployeeIdHandler = defineHandler({
  param: { '~standard': type({ conceptEmployeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const postProvidersEmployersConceptemployeesConceptEmployeeIdAssessmentInitiateHandler =
  defineHandler({
    param: { '~standard': type({ conceptEmployeeId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdCitizenservicenumberHandler =
  defineHandler({
    param: { '~standard': type({ conceptEmployeeId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersConceptemployeesConceptEmployeeIdCitizenservicenumberHandler =
  defineHandler({
    param: { '~standard': type({ conceptEmployeeId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const patchProvidersEmployersConceptemployeesConceptEmployeeIdConvertToEmployeeHandler =
  defineHandler({
    param: { '~standard': type({ conceptEmployeeId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
        'x-validateonly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsHandler = defineHandler(
  {
    param: { '~standard': type({ conceptEmployeeId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  },
)

export const postProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsHandler =
  defineHandler({
    param: { '~standard': type({ conceptEmployeeId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ conceptEmployeeId: 'string.uuid', documentId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/) })['~standard'],
    },
  })

export const putProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ conceptEmployeeId: 'string.uuid', documentId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ conceptEmployeeId: 'string.uuid', documentId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdAudittrailHandler =
  defineHandler({
    param: {
      '~standard': type({ documentId: 'string', conceptEmployeeId: 'string.uuid' })['~standard'],
    },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdSignatureHandler =
  defineHandler({
    param: {
      '~standard': type({ conceptEmployeeId: 'string.uuid', documentId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdSignatureHandler =
  defineHandler({
    param: {
      '~standard': type({ conceptEmployeeId: 'string.uuid', documentId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdSignatureInitiateHandler =
  defineHandler({
    param: {
      '~standard': type({ conceptEmployeeId: 'string.uuid', documentId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdDocumentsDocumentIdSignatureReportHandler =
  defineHandler({
    param: {
      '~standard': type({ conceptEmployeeId: 'string.uuid', documentId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersConceptemployeesConceptEmployeeIdDocumenttemplatesDocumentIdGeneratedocumentHandler =
  defineHandler({
    param: {
      '~standard': type({ conceptEmployeeId: 'string.uuid', documentId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersConceptemployeesConceptEmployeeIdDocumenttemplatesDocumentIdGeneratedocumentPreviewHandler =
  defineHandler({
    param: {
      '~standard': type({ conceptEmployeeId: 'string.uuid', documentId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdDossierHandler = defineHandler({
  param: { '~standard': type({ conceptEmployeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const deleteProvidersEmployersConceptemployeesConceptEmployeeIdDossierHandler =
  defineHandler({
    param: { '~standard': type({ conceptEmployeeId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const postProvidersEmployersConceptemployeesConceptEmployeeIdPreboardingtrajectoryHandler =
  defineHandler({
    param: { '~standard': type({ conceptEmployeeId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const patchProvidersEmployersConceptemployeesConceptEmployeeIdPreboardingtrajectoryHandler =
  defineHandler({
    param: { '~standard': type({ conceptEmployeeId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersConceptemployeesConceptEmployeeIdSelfserviceHandler =
  defineHandler({
    param: { '~standard': type({ conceptEmployeeId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        employeeId: 'string.uuid',
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersContractcodesContractCodeIdHandler = defineHandler({
  param: { '~standard': type({ contractCodeId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersContractcodesContractCodeIdHandler = defineHandler({
  param: { '~standard': type({ contractCodeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersContractcodesContractCodeIdHandler = defineHandler({
  param: { '~standard': type({ contractCodeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersEmployersCustomfieldsCustomFieldIdHandler = defineHandler({
  param: { '~standard': type({ customFieldId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersCustomfieldsCustomFieldIdHandler = defineHandler({
  param: { '~standard': type({ customFieldId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersCustomfieldsCustomFieldIdHandler = defineHandler({
  param: { '~standard': type({ customFieldId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersEmployersCustomholidaysCustomHolidayIdHandler = defineHandler({
  param: { '~standard': type({ customHolidayId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersCustomholidaysCustomHolidayIdHandler = defineHandler({
  param: { '~standard': type({ customHolidayId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersCustomholidaysCustomHolidayIdHandler = defineHandler({
  param: { '~standard': type({ customHolidayId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersEmployersDepartmentsDepartmentIdHandler = defineHandler({
  param: { '~standard': type({ departmentId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersDepartmentsDepartmentIdHandler = defineHandler({
  param: { '~standard': type({ departmentId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const getProvidersEmployersEducationfurtherindicationsEducationFurtherIndicationIdHandler =
  defineHandler({
    param: { '~standard': type({ educationFurtherIndicationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEducationfurtherindicationsEducationFurtherIndicationIdHandler =
  defineHandler({
    param: { '~standard': type({ educationFurtherIndicationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEducationfurtherindicationsEducationFurtherIndicationIdHandler =
  defineHandler({
    param: { '~standard': type({ educationFurtherIndicationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEducationtypesEducationTypeIdHandler = defineHandler({
  param: { '~standard': type({ educationTypeId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEducationtypesEducationTypeIdHandler = defineHandler({
  param: { '~standard': type({ educationTypeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersEducationtypesEducationTypeIdHandler = defineHandler({
  param: { '~standard': type({ educationTypeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const deleteProvidersEmployersEmailidentitiesEmailIdentityIdHandler = defineHandler({
  param: { '~standard': type({ emailIdentityId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const postProvidersEmployersEmailidentitiesEmailIdentityIdSendtestemailHandler =
  defineHandler({
    param: { '~standard': type({ emailIdentityId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesAbsencesAbsencecontactHistoryAbsencecontactHistoryIdHandler =
  defineHandler({
    param: { '~standard': type({ absencecontactHistoryId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesAbsencesAbsencecontactHistoryAbsencecontactHistoryIdHandler =
  defineHandler({
    param: { '~standard': type({ absencecontactHistoryId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesAbsencesAbsencecontactHistoryAbsencecontactHistoryIdHandler =
  defineHandler({
    param: { '~standard': type({ absencecontactHistoryId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesAbsencesAbsenceprogressAbsenceProgressIdHandler =
  defineHandler({
    param: { '~standard': type({ absenceProgressId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesAbsencesAbsenceprogressAbsenceProgressIdHandler =
  defineHandler({
    param: { '~standard': type({ absenceProgressId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesAbsencesAbsenceprogressAbsenceProgressIdHandler =
  defineHandler({
    param: { '~standard': type({ absenceProgressId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesAbsencesAbsenceIdHandler = defineHandler({
  param: { '~standard': type({ absenceId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEmployeesAbsencesAbsenceIdHandler = defineHandler({
  param: { '~standard': type({ absenceId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersEmployeesAbsencesAbsenceIdHandler = defineHandler({
  param: { '~standard': type({ absenceId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersEmployersEmployeesAbsencesAbsenceIdAbsencecontactHistoryHandler =
  defineHandler({
    param: { '~standard': type({ absenceId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesAbsencesAbsenceIdAbsencecontactHistoryHandler =
  defineHandler({
    param: { '~standard': type({ absenceId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesAbsencesAbsenceIdAbsenceprogressHandler = defineHandler({
  param: { '~standard': type({ absenceId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployeesAbsencesAbsenceIdAbsenceprogressHandler = defineHandler(
  {
    param: { '~standard': type({ absenceId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  },
)

export const patchProvidersEmployersEmployeesAbsencesAbsenceIdCloseabsenceHandler = defineHandler({
  param: { '~standard': type({ absenceId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const patchProvidersEmployersEmployeesAbsencesAbsenceIdReopenabsenceHandler = defineHandler({
  param: { '~standard': type({ absenceId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const getProvidersEmployersEmployeesChildrenChildIdHandler = defineHandler({
  param: { '~standard': type({ childId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEmployeesChildrenChildIdHandler = defineHandler({
  param: { '~standard': type({ childId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersEmployeesChildrenChildIdHandler = defineHandler({
  param: { '~standard': type({ childId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersEmployersEmployeesContactsContactIdHandler = defineHandler({
  param: { '~standard': type({ contactId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEmployeesContactsContactIdHandler = defineHandler({
  param: { '~standard': type({ contactId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersEmployeesContactsContactIdHandler = defineHandler({
  param: { '~standard': type({ contactId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersEmployersEmployeesCustomfieldsEmployeeCustomFieldIdHandler = defineHandler(
  {
    param: { '~standard': type({ employeeCustomFieldId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  },
)

export const putProvidersEmployersEmployeesCustomfieldsEmployeeCustomFieldIdHandler = defineHandler(
  {
    param: { '~standard': type({ employeeCustomFieldId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  },
)

export const deleteProvidersEmployersEmployeesCustomfieldsEmployeeCustomFieldIdHandler =
  defineHandler({
    param: { '~standard': type({ employeeCustomFieldId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEducationsEmployeeEducationIdHandler = defineHandler({
  param: { '~standard': type({ employeeEducationId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEmployeesEducationsEmployeeEducationIdHandler = defineHandler({
  param: { '~standard': type({ employeeEducationId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersEmployeesEducationsEmployeeEducationIdHandler = defineHandler({
  param: { '~standard': type({ employeeEducationId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const patchProvidersEmployersEmployeesEmploymentsWageProposalsHandler = defineHandler({
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployeesEmploymentsAbpfundsAbpFundIdHandler = defineHandler({
  param: { '~standard': type({ abpFundId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEmployeesEmploymentsAbpfundsAbpFundIdHandler = defineHandler({
  param: { '~standard': type({ abpFundId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersEmployeesEmploymentsAbpfundsAbpFundIdHandler = defineHandler({
  param: { '~standard': type({ abpFundId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersEmployersEmployeesEmploymentsAttachmentsofearningsAttachmentOfEarningsIdHandler =
  defineHandler({
    param: { '~standard': type({ attachmentOfEarningsId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsAttachmentsofearningsAttachmentOfEarningsIdHandler =
  defineHandler({
    param: { '~standard': type({ attachmentOfEarningsId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsAttachmentsofearningsAttachmentOfEarningsIdHandler =
  defineHandler({
    param: { '~standard': type({ attachmentOfEarningsId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsBasesforcalculationBaseforcalculationIdHandler =
  defineHandler({
    param: { '~standard': type({ baseforcalculationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsBasesforcalculationBaseforcalculationIdHandler =
  defineHandler({
    param: { '~standard': type({ baseforcalculationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsBasesforcalculationBaseforcalculationIdHandler =
  defineHandler({
    param: { '~standard': type({ baseforcalculationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsBasesforemploymentfundcalculationBaseforemploymentfundcalculationIdHandler =
  defineHandler({
    param: {
      '~standard': type({ baseforemploymentfundcalculationId: 'string.uuid' })['~standard'],
    },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsBasesforemploymentfundcalculationBaseforemploymentfundcalculationIdHandler =
  defineHandler({
    param: {
      '~standard': type({ baseforemploymentfundcalculationId: 'string.uuid' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsBasesforemploymentfundcalculationBaseforemploymentfundcalculationIdHandler =
  defineHandler({
    param: {
      '~standard': type({ baseforemploymentfundcalculationId: 'string.uuid' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsBenefitsAndDeductionsBenefitsanddeductionsIdHandler =
  defineHandler({
    param: { '~standard': type({ benefitsanddeductionsId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsBenefitsAndDeductionsBenefitsanddeductionsIdHandler =
  defineHandler({
    param: { '~standard': type({ benefitsanddeductionsId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsBenefitsAndDeductionsBenefitsanddeductionsIdHandler =
  defineHandler({
    param: { '~standard': type({ benefitsanddeductionsId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsBenefitsinkindBenefitInKindIdHandler =
  defineHandler({
    param: { '~standard': type({ benefitInKindId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsBenefitsinkindBenefitInKindIdHandler =
  defineHandler({
    param: { '~standard': type({ benefitInKindId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsBenefitsinkindBenefitInKindIdHandler =
  defineHandler({
    param: { '~standard': type({ benefitInKindId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsCompanycarsCompanyCarIdHandler =
  defineHandler({
    param: { '~standard': type({ companyCarId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsCompanycarsCompanyCarIdHandler =
  defineHandler({
    param: { '~standard': type({ companyCarId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsCompanycarsCompanyCarIdHandler =
  defineHandler({
    param: { '~standard': type({ companyCarId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsCostperhourCostperhourIdHandler =
  defineHandler({
    param: { '~standard': type({ costperhourId: 'string' })['~standard'] },
    query: { '~standard': type({ costPerHourId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsCostperhourCostperhourIdHandler =
  defineHandler({
    param: { '~standard': type({ costperhourId: 'string' })['~standard'] },
    query: { '~standard': type({ costPerHourId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsCostperhourCostperhourIdHandler =
  defineHandler({
    param: { '~standard': type({ costperhourId: 'string' })['~standard'] },
    query: { '~standard': type({ costPerHourId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsCustomfieldsEmploymentCustomFieldIdHandler =
  defineHandler({
    param: { '~standard': type({ employmentCustomFieldId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsCustomfieldsEmploymentCustomFieldIdHandler =
  defineHandler({
    param: { '~standard': type({ employmentCustomFieldId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsCustomfieldsEmploymentCustomFieldIdHandler =
  defineHandler({
    param: { '~standard': type({ employmentCustomFieldId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsCustomnotificationsCustomNotificationIdHandler =
  defineHandler({
    param: { '~standard': type({ customNotificationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsCustomnotificationsCustomNotificationIdHandler =
  defineHandler({
    param: { '~standard': type({ customNotificationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsCustomnotificationsCustomNotificationIdHandler =
  defineHandler({
    param: { '~standard': type({ customNotificationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const patchProvidersEmployersEmployeesEmploymentsDeclarationsProcessHandler = defineHandler({
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/) })['~standard'],
  },
})

export const patchProvidersEmployersEmployeesEmploymentsDeclarationsReviewHandler = defineHandler({
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployeesEmploymentsDeclarationsDeclarationIdHandler =
  defineHandler({
    param: { '~standard': type({ declarationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsDeclarationsDeclarationIdAttachmentHandler =
  defineHandler({
    param: { '~standard': type({ declarationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/) })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsDeclarationsDeclarationIdAudittrailHandler =
  defineHandler({
    param: { '~standard': type({ declarationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsDeviatingawfcontributionsDeviatingAwfContributionIdHandler =
  defineHandler({
    param: { '~standard': type({ deviatingAwfContributionId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsDeviatingawfcontributionsDeviatingAwfContributionIdHandler =
  defineHandler({
    param: { '~standard': type({ deviatingAwfContributionId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsDeviatingawfcontributionsDeviatingAwfContributionIdHandler =
  defineHandler({
    param: { '~standard': type({ deviatingAwfContributionId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsDeviatinghourlywagesDeviatingHourlyWageIdHandler =
  defineHandler({
    param: { '~standard': type({ deviatingHourlyWageId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsDeviatinghourlywagesDeviatingHourlyWageIdHandler =
  defineHandler({
    param: { '~standard': type({ deviatingHourlyWageId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsDeviatinghourlywagesDeviatingHourlyWageIdHandler =
  defineHandler({
    param: { '~standard': type({ deviatingHourlyWageId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentfundsEmploymentFundIdHandler =
  defineHandler({
    param: { '~standard': type({ employmentFundId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsEmploymentfundsEmploymentFundIdHandler =
  defineHandler({
    param: { '~standard': type({ employmentFundId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsEmploymentfundsEmploymentFundIdHandler =
  defineHandler({
    param: { '~standard': type({ employmentFundId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsFiscalcompanycarsFiscalCompanyCarIdHandler =
  defineHandler({
    param: { '~standard': type({ fiscalCompanyCarId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsFiscalcompanycarsFiscalCompanyCarIdHandler =
  defineHandler({
    param: { '~standard': type({ fiscalCompanyCarId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsFiscalcompanycarsFiscalCompanyCarIdHandler =
  defineHandler({
    param: { '~standard': type({ fiscalCompanyCarId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsFiscalpropertiesFiscalPropertiesIdHandler =
  defineHandler({
    param: { '~standard': type({ fiscalPropertiesId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsFiscalpropertiesFiscalPropertiesIdHandler =
  defineHandler({
    param: { '~standard': type({ fiscalPropertiesId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsFiscalpropertiesFiscalPropertiesIdHandler =
  defineHandler({
    param: { '~standard': type({ fiscalPropertiesId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsHealthcareinsuranceactconfigurationsHealthcareInsuranceActConfigurationIdHandler =
  defineHandler({
    param: {
      '~standard': type({ healthcareInsuranceActConfigurationId: 'string.uuid' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsHealthcareinsuranceactconfigurationsHealthcareInsuranceActConfigurationIdHandler =
  defineHandler({
    param: {
      '~standard': type({ healthcareInsuranceActConfigurationId: 'string.uuid' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsHealthcareinsuranceactconfigurationsHealthcareInsuranceActConfigurationIdHandler =
  defineHandler({
    param: {
      '~standard': type({ healthcareInsuranceActConfigurationId: 'string.uuid' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsJournalallocationsJournalAllocationIdHandler =
  defineHandler({
    param: { '~standard': type({ journalAllocationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsJournalallocationsJournalAllocationIdHandler =
  defineHandler({
    param: { '~standard': type({ journalAllocationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsJournalallocationsJournalAllocationIdHandler =
  defineHandler({
    param: { '~standard': type({ journalAllocationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsLeaveLeaveIdHandler = defineHandler({
  param: { '~standard': type({ leaveId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEmployeesEmploymentsLeaveLeaveIdHandler = defineHandler({
  param: { '~standard': type({ leaveId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersEmployeesEmploymentsLeaveLeaveIdHandler = defineHandler({
  param: { '~standard': type({ leaveId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersEmployersEmployeesEmploymentsLeaveLeaveIdMetadataHandler = defineHandler({
  param: { '~standard': type({ leaveId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const patchProvidersEmployersEmployeesEmploymentsLeaverequestsHandler = defineHandler({
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployeesEmploymentsLeaverequestsLeaveRequestIdHandler =
  defineHandler({
    param: { '~standard': type({ leaveRequestId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsLeaverequestsLeaveRequestIdHandler =
  defineHandler({
    param: { '~standard': type({ leaveRequestId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsNotesNoteIdHandler = defineHandler({
  param: { '~standard': type({ noteId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEmployeesEmploymentsNotesNoteIdHandler = defineHandler({
  param: { '~standard': type({ noteId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersEmployeesEmploymentsNotesNoteIdHandler = defineHandler({
  param: { '~standard': type({ noteId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersEmployersEmployeesEmploymentsOrganizationalentitiesOrganizationalEntityIdHandler =
  defineHandler({
    param: { '~standard': type({ organizationalEntityId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsOrganizationalentitiesOrganizationalEntityIdHandler =
  defineHandler({
    param: { '~standard': type({ organizationalEntityId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsOrganizationalentitiesOrganizationalEntityIdHandler =
  defineHandler({
    param: { '~standard': type({ organizationalEntityId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsOtherPayrollVariablesOtherPayrollVariablesIdHandler =
  defineHandler({
    param: { '~standard': type({ otherPayrollVariablesId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsOtherPayrollVariablesOtherPayrollVariablesIdHandler =
  defineHandler({
    param: { '~standard': type({ otherPayrollVariablesId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsOtherPayrollVariablesOtherPayrollVariablesIdHandler =
  defineHandler({
    param: { '~standard': type({ otherPayrollVariablesId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsPaymentinformationnonsepaPaymentInformationNonSepaIdHandler =
  defineHandler({
    param: { '~standard': type({ paymentInformationNonSepaId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsPaymentinformationnonsepaPaymentInformationNonSepaIdHandler =
  defineHandler({
    param: { '~standard': type({ paymentInformationNonSepaId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsPaymentinformationnonsepaPaymentInformationNonSepaIdHandler =
  defineHandler({
    param: { '~standard': type({ paymentInformationNonSepaId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsPaymentinformationsepaPaymentInformationSepaIdHandler =
  defineHandler({
    param: { '~standard': type({ paymentInformationSepaId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsPaymentinformationsepaPaymentInformationSepaIdHandler =
  defineHandler({
    param: { '~standard': type({ paymentInformationSepaId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsPaymentinformationsepaPaymentInformationSepaIdHandler =
  defineHandler({
    param: { '~standard': type({ paymentInformationSepaId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsPaymentinformationsepaseparatepaymentsPaymentInformationSepaSeparatePaymentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ paymentInformationSepaSeparatePaymentId: 'string.uuid' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsPaymentinformationsepaseparatepaymentsPaymentInformationSepaSeparatePaymentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ paymentInformationSepaSeparatePaymentId: 'string.uuid' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsPaymentinformationsepaseparatepaymentsPaymentInformationSepaSeparatePaymentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ paymentInformationSepaSeparatePaymentId: 'string.uuid' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsPayrollperioddataPayrollperioddataIdHandler =
  defineHandler({
    param: { '~standard': type({ payrollperioddataId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsPayrollperioddataPayrollperioddataIdHandler =
  defineHandler({
    param: { '~standard': type({ payrollperioddataId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsPayrollperioddataPayrollperioddataIdHandler =
  defineHandler({
    param: { '~standard': type({ payrollperioddataId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsPensionbenefitsPensionBenefitIdHandler =
  defineHandler({
    param: { '~standard': type({ pensionBenefitId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsPensionbenefitsPensionBenefitIdHandler =
  defineHandler({
    param: { '~standard': type({ pensionBenefitId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsPensionbenefitsPensionBenefitIdHandler =
  defineHandler({
    param: { '~standard': type({ pensionBenefitId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsProtectedearningsProtectedEarningsIdHandler =
  defineHandler({
    param: { '~standard': type({ protectedEarningsId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsProtectedearningsProtectedEarningsIdHandler =
  defineHandler({
    param: { '~standard': type({ protectedEarningsId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsProtectedearningsProtectedEarningsIdHandler =
  defineHandler({
    param: { '~standard': type({ protectedEarningsId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsSocialsecuritybenefitsSocialSecurityBenefitIdHandler =
  defineHandler({
    param: { '~standard': type({ socialSecurityBenefitId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsSocialsecuritybenefitsSocialSecurityBenefitIdHandler =
  defineHandler({
    param: { '~standard': type({ socialSecurityBenefitId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsSocialsecuritybenefitsSocialSecurityBenefitIdHandler =
  defineHandler({
    param: { '~standard': type({ socialSecurityBenefitId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsSocialsecurityconfigurationsSocialSecurityConfigurationIdHandler =
  defineHandler({
    param: { '~standard': type({ socialSecurityConfigurationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsSocialsecurityconfigurationsSocialSecurityConfigurationIdHandler =
  defineHandler({
    param: { '~standard': type({ socialSecurityConfigurationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsSocialsecurityconfigurationsSocialSecurityConfigurationIdHandler =
  defineHandler({
    param: { '~standard': type({ socialSecurityConfigurationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsWachtgeldWachtegeldenIdHandler =
  defineHandler({
    param: { '~standard': type({ wachtegeldenId: 'string' })['~standard'] },
    query: { '~standard': type({ wachtgeldId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsWachtgeldWachtegeldenIdHandler =
  defineHandler({
    param: { '~standard': type({ wachtegeldenId: 'string' })['~standard'] },
    query: { '~standard': type({ wachtgeldId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsWachtgeldWachtegeldenIdHandler =
  defineHandler({
    param: { '~standard': type({ wachtegeldenId: 'string' })['~standard'] },
    query: { '~standard': type({ wachtgeldId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsWagesWageIdHandler = defineHandler({
  param: { '~standard': type({ wageId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEmployeesEmploymentsWagesWageIdHandler = defineHandler({
  param: { '~standard': type({ wageId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersEmployeesEmploymentsWagesWageIdHandler = defineHandler({
  param: { '~standard': type({ wageId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersEmployersEmployeesEmploymentsWorkinghoursWorkinghoursIdHandler =
  defineHandler({
    param: { '~standard': type({ workinghoursId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsWorkinghoursWorkinghoursIdHandler =
  defineHandler({
    param: { '~standard': type({ workinghoursId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsWorkinghoursWorkinghoursIdHandler =
  defineHandler({
    param: { '~standard': type({ workinghoursId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdHandler = defineHandler({
  param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEmployeesEmploymentsEmploymentIdHandler = defineHandler({
  param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdHandler = defineHandler({
  param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdAbpfundsHandler = defineHandler({
  param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdAbpfundsHandler = defineHandler({
  param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdAttachmentsofearningsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdAttachmentsofearningsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdBasesforcalculationHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdBasesforcalculationHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdBasesforemploymentfundcalculationHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdBasesforemploymentfundcalculationHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdBenefitsInKindHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdBenefitsInKindHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdBenefitsanddeductionsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdBenefitsanddeductionsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdCompanycarsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdCompanycarsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdCorrectstartdateHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdCostperhourHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'includeEstimation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdCostperhourHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdCustomfieldsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdCustomfieldsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdCustomnotificationsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdCustomnotificationsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDeclarationsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDeviatingawfcontributionsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdDeviatingawfcontributionsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDeviatinghourlywagesHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdDeviatinghourlywagesHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsHandler = defineHandler({
  param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsHandler = defineHandler(
  {
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  },
)

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ employmentId: 'string.uuid', documentId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/) })['~standard'],
    },
  })

export const putProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ employmentId: 'string.uuid', documentId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ employmentId: 'string.uuid', documentId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdAudittrailHandler =
  defineHandler({
    param: {
      '~standard': type({ documentId: 'string', employmentId: 'string.uuid' })['~standard'],
    },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdSignatureHandler =
  defineHandler({
    param: {
      '~standard': type({ employmentId: 'string.uuid', documentId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdSignatureHandler =
  defineHandler({
    param: {
      '~standard': type({ employmentId: 'string.uuid', documentId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdSignatureInitiateHandler =
  defineHandler({
    param: {
      '~standard': type({ employmentId: 'string.uuid', documentId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdDocumentsDocumentIdSignatureReportHandler =
  defineHandler({
    param: {
      '~standard': type({ employmentId: 'string.uuid', documentId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdDocumenttemplatesDocumentIdGeneratedocumentHandler =
  defineHandler({
    param: {
      '~standard': type({ employmentId: 'string.uuid', documentId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdDocumenttemplatesDocumentIdGeneratedocumentPreviewHandler =
  defineHandler({
    param: {
      '~standard': type({ employmentId: 'string.uuid', documentId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdEmployeeprofileHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdEmploymentfundsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdEmploymentfundsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdFiscalcompanycarsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdFiscalcompanycarsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdFiscalpropertiesHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdFiscalpropertiesHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdHealthcareinsuranceactconfigurationsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdHealthcareinsuranceactconfigurationsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdJournalallocationsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdJournalallocationsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveHandler = defineHandler({
  param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveHandler = defineHandler({
  param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveDefaultsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveMetadataHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveOverviewYearHandler =
  defineHandler({
    param: {
      '~standard': type({
        employmentId: 'string.uuid',
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaveProposedleavehoursHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'startDate?': type('string').and(/date/),
        'endDate?': type('string').and(/date/),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeavebalancesHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeavepoliciesHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdLeavepoliciesHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
    json: {
      '~standard': type(
        type({
          action: type("'link' | 'unlink'").describe('The action to perform.'),
          id: type('string.uuid')
            .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
            .describe('The unique identifier (GUID/UUID) of the leave policy'),
        }),
      ).array()['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdLeaverequestsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdNotesHandler = defineHandler({
  param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdNotesHandler = defineHandler({
  param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdOrganizationalentitiesHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdOrganizationalentitiesHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdOtherPayrollVariablesHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdOtherPayrollVariablesHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationnonsepaHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationnonsepaHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationsepaHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationsepaHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationsepaseparatepaymentsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdPaymentinformationsepaseparatepaymentsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollSimulatorDataHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollperioddataHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollperioddataHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollperioddataHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayrollperiodresultsYearYearHandler =
  defineHandler({
    param: {
      '~standard': type({
        employmentId: 'string.uuid',
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayslipsHandler = defineHandler({
  param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayslipsSummaryPayrollPeriodIdHandler =
  defineHandler({
    param: {
      '~standard': type({ employmentId: 'string.uuid', payrollPeriodId: 'string.uuid' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayslipsPayrollrunIdHandler =
  defineHandler({
    param: {
      '~standard': type({ employmentId: 'string.uuid', payrollrunId: 'string.uuid' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPayslipsYearHandler =
  defineHandler({
    param: {
      '~standard': type({
        employmentId: 'string.uuid',
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdPensionbenefitsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdPensionbenefitsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdProtectedearningsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdProtectedearningsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdReinstateHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdSocialsecuritybenefitsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdSocialsecuritybenefitsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdSocialsecurityconfigurationsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdSocialsecurityconfigurationsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const patchProvidersEmployersEmployeesEmploymentsEmploymentIdTerminateHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdTransitioncompensationHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdTransitioncompensationCalculateHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdTransitioncompensationCalculateDefaultsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdWachtgeldHandler = defineHandler({
  param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdWachtgeldHandler = defineHandler(
  {
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  },
)

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdWageprojectionHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdWageprojectionBasedOnDefaultClaConfigurationHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdWagesHandler = defineHandler({
  param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdWagesHandler = defineHandler({
  param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdWagesheetYearHandler =
  defineHandler({
    param: {
      '~standard': type({
        employmentId: 'string.uuid',
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdWorkinghoursHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployeesEmploymentsEmploymentIdWorkinghoursHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdYearendstatementsHandler =
  defineHandler({
    param: { '~standard': type({ employmentId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmploymentsEmploymentIdYearendstatementsYearHandler =
  defineHandler({
    param: {
      '~standard': type({
        employmentId: 'string.uuid',
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesNotesNoteIdHandler = defineHandler({
  param: { '~standard': type({ noteId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEmployeesNotesNoteIdHandler = defineHandler({
  param: { '~standard': type({ noteId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersEmployeesNotesNoteIdHandler = defineHandler({
  param: { '~standard': type({ noteId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersEmployersEmployeesPartnersPartnerIdHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEmployeesPartnersPartnerIdHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersEmployeesPartnersPartnerIdHandler = defineHandler({
  param: { '~standard': type({ partnerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const patchProvidersEmployersEmployeesSelfserviceHandler = defineHandler({
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployeesEmployeeIdHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEmployeesEmployeeIdHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const getProvidersEmployersEmployeesEmployeeIdAbsencesHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployeesEmployeeIdAbsencesHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployeesEmployeeIdAbsencesOverviewHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      startDate: type('string').and(/date/),
      endDate: type('string').and(/date/),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployeesEmployeeIdBenifyurlHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployeesEmployeeIdChangeaddressrequestHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const postProvidersEmployersEmployeesEmployeeIdChangecontactinformationrequestHandler =
  defineHandler({
    param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmployeeIdChildrenHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployeesEmployeeIdChildrenHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployeesEmployeeIdCitizenservicenumberHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEmployeesEmployeeIdCitizenservicenumberHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const getProvidersEmployersEmployeesEmployeeIdContactsHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployeesEmployeeIdContactsHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployeesEmployeeIdCustomfieldsHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployeesEmployeeIdCustomfieldsHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployeesEmployeeIdEducationsHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployeesEmployeeIdEducationsHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployeesEmployeeIdEmploymentsHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployeesEmployeeIdEmploymentsHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployeesEmployeeIdNotesHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployeesEmployeeIdNotesHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployeesEmployeeIdOccupationaldisabilitiesHandler =
  defineHandler({
    param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmployeeIdPartnersHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployeesEmployeeIdPartnersHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployeesEmployeeIdPhotoHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployeesEmployeeIdPhotoHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const deleteProvidersEmployersEmployeesEmployeeIdPhotoHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersEmployersEmployeesEmployeeIdPhotoVersionHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid', version: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const patchProvidersEmployersEmployeesEmployeeIdRevokeEmployeeSelfServiceAccessHandler =
  defineHandler({
    param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployeesEmployeeIdSelfserviceHandler = defineHandler({
  param: { '~standard': type({ employeeId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersFunctionsFunctionIdHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersFunctionsFunctionIdHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const getProvidersEmployersLastmodifiedversionnumbersHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersLeavePoliciesAgebasedleaveAgeBasedLeaveIdHandler = defineHandler({
  param: { '~standard': type({ ageBasedLeaveId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersLeavePoliciesAgebasedleaveAgeBasedLeaveIdHandler = defineHandler({
  param: { '~standard': type({ ageBasedLeaveId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersLeavePoliciesAgebasedleaveAgeBasedLeaveIdHandler =
  defineHandler({
    param: { '~standard': type({ ageBasedLeaveId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersLeavePoliciesWagebasedleaveWageBasedLeaveIdHandler =
  defineHandler({
    param: { '~standard': type({ wageBasedLeaveId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersLeavePoliciesWagebasedleaveWageBasedLeaveIdHandler =
  defineHandler({
    param: { '~standard': type({ wageBasedLeaveId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersLeavePoliciesWagebasedleaveWageBasedLeaveIdHandler =
  defineHandler({
    param: { '~standard': type({ wageBasedLeaveId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersLeavePoliciesYearsofservicebasedleaveYearsOfServiceBasedLeaveIdHandler =
  defineHandler({
    param: { '~standard': type({ yearsOfServiceBasedLeaveId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersLeavePoliciesYearsofservicebasedleaveYearsOfServiceBasedLeaveIdHandler =
  defineHandler({
    param: { '~standard': type({ yearsOfServiceBasedLeaveId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersLeavePoliciesYearsofservicebasedleaveYearsOfServiceBasedLeaveIdHandler =
  defineHandler({
    param: { '~standard': type({ yearsOfServiceBasedLeaveId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersLeavePoliciesLeavePolicyIdHandler = defineHandler({
  param: { '~standard': type({ leavePolicyId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersLeavePoliciesLeavePolicyIdHandler = defineHandler({
  param: { '~standard': type({ leavePolicyId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersLeavePoliciesLeavePolicyIdHandler = defineHandler({
  param: { '~standard': type({ leavePolicyId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersEmployersLeavePoliciesLeavePolicyIdAgebasedleaveHandler = defineHandler({
  param: { '~standard': type({ leavePolicyId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersLeavePoliciesLeavePolicyIdAgebasedleaveHandler = defineHandler({
  param: { '~standard': type({ leavePolicyId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersLeavePoliciesLeavePolicyIdWagebasedleaveHandler = defineHandler({
  param: { '~standard': type({ leavePolicyId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersLeavePoliciesLeavePolicyIdWagebasedleaveHandler = defineHandler({
  param: { '~standard': type({ leavePolicyId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersLeavePoliciesLeavePolicyIdYearsofservicebasedleaveHandler =
  defineHandler({
    param: { '~standard': type({ leavePolicyId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersLeavePoliciesLeavePolicyIdYearsofservicebasedleaveHandler =
  defineHandler({
    param: { '~standard': type({ leavePolicyId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersLeavepoliciesLeavePolicyIdEmploymentsHandler = defineHandler({
  param: { '~standard': type({ leavePolicyId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const patchProvidersEmployersLeavepoliciesLeavePolicyIdEmploymentsHandler = defineHandler({
  param: { '~standard': type({ leavePolicyId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(
      type({
        action: type("'link' | 'unlink'").describe('The action to perform.'),
        id: type('string.uuid')
          .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
          .describe('The unique identifier (GUID/UUID) of the employment'),
      }),
    ).array()['~standard'],
  },
})

export const getProvidersEmployersMinimizedHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersNotesNoteIdHandler = defineHandler({
  param: { '~standard': type({ noteId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersNotesNoteIdHandler = defineHandler({
  param: { '~standard': type({ noteId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersNotesNoteIdHandler = defineHandler({
  param: { '~standard': type({ noteId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const patchProvidersEmployersNotificationsHandler = defineHandler({
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(
      type({
        action: type("'markAsRead'").describe('The action to perform on the notification'),
        id: type('string.uuid')
          .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
          .describe('The unique identifier of an object (GUID/UUID)'),
      }),
    ).array()['~standard'],
  },
})

export const patchProvidersEmployersPayrollAdministrationsPayrollAdministrationIdMdvNotificationsHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/) })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsApgpensiondeclarationsApgPensionDeclarationIdHandler =
  defineHandler({
    param: { '~standard': type({ apgPensionDeclarationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const patchProvidersEmployersPayrolladministrationsApgpensiondeclarationsApgPensionDeclarationIdHandler =
  defineHandler({
    param: { '~standard': type({ apgPensionDeclarationId: 'string' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        action: type("'confirm' | 'cancel'").describe(
          'The action to perform on the apg pensiondeclaration',
        ),
        id: 'unknown',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsApgpensiondeclarationsApgPensionDeclarationIdMessageHandler =
  defineHandler({
    param: { '~standard': type({ apgPensionDeclarationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsApgpensiondeclarationsApgPensionDeclarationIdOverviewHandler =
  defineHandler({
    param: { '~standard': type({ apgPensionDeclarationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdHandler =
  defineHandler({
    param: { '~standard': type({ journalrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const patchProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdHandler =
  defineHandler({
    param: { '~standard': type({ journalrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdDownloadHandler =
  defineHandler({
    param: { '~standard': type({ journalrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdErrorsHandler =
  defineHandler({
    param: { '~standard': type({ journalrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdExportAuditTrailHandler =
  defineHandler({
    param: { '~standard': type({ journalrunId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdResultsHandler =
  defineHandler({
    param: { '~standard': type({ journalrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdRunoverviewHandler =
  defineHandler({
    param: { '~standard': type({ journalrunId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        reportJournalNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        reportVoucherNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reportDescription?': 'string',
        reportYear: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        reportPeriodNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        reportDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdRunoverviewperemploymentHandler =
  defineHandler({
    param: { '~standard': type({ journalrunId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        reportJournalNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        reportVoucherNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reportDescription?': 'string',
        reportYear: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        reportPeriodNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        reportDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersPayrolladministrationsJournalrunsJournalrunIdSendHandler =
  defineHandler({
    param: { '~standard': type({ journalrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const patchProvidersEmployersPayrolladministrationsPayrollrunsHandler = defineHandler({
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(
      type({
        action: type("'confirm' | 'cancel'").describe('The action to perform on the payroll run'),
        id: type('string.uuid')
          .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
          .describe('The unique identifier (GUID/UUID) of the payroll run.'),
      }),
    ).array()['~standard'],
  },
})

export const getProvidersEmployersPayrolladministrationsPayrollrunsNotesNoteIdHandler =
  defineHandler({
    param: { '~standard': type({ noteId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersPayrolladministrationsPayrollrunsNotesNoteIdHandler =
  defineHandler({
    param: { '~standard': type({ noteId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersPayrolladministrationsPayrollrunsNotesNoteIdHandler =
  defineHandler({
    param: { '~standard': type({ noteId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsSepafilesSepafileIdHandler =
  defineHandler({
    param: { '~standard': type({ sepafileId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'paymentType?': "'Other' | 'Salary'",
        'batchBooking?': "'BtchBookgExclude' | 'BtchBookgTrue' | 'BtchBookgFalse'",
        requestedExecutionDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdHandler =
  defineHandler({
    param: { '~standard': type({ payrollrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdBalanceSheetHandler =
  defineHandler({
    param: { '~standard': type({ payrollrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdDefaultsetHandler =
  defineHandler({
    param: { '~standard': type({ payrollrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdErrorsandwarningsHandler =
  defineHandler({
    param: { '~standard': type({ payrollrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdJournalentriesperdistributionunitoverviewsHandler =
  defineHandler({
    param: { '~standard': type({ payrollrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdNotesHandler =
  defineHandler({
    param: { '~standard': type({ payrollrunId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdNotesHandler =
  defineHandler({
    param: { '~standard': type({ payrollrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdPaymentoverviewsHandler =
  defineHandler({
    param: { '~standard': type({ payrollrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdPayrollcontrolregisterHandler =
  defineHandler({
    param: { '~standard': type({ payrollrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdPayslipsHandler =
  defineHandler({
    param: { '~standard': type({ payrollrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdResultsHandler =
  defineHandler({
    param: { '~standard': type({ payrollrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdRunoverviewsHandler =
  defineHandler({
    param: { '~standard': type({ payrollrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdSepafilesHandler =
  defineHandler({
    param: { '~standard': type({ payrollrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdTotalsepafileHandler =
  defineHandler({
    param: { '~standard': type({ payrollrunId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'paymentType?': "'Other' | 'Salary'",
        'batchBooking?': "'BtchBookgExclude' | 'BtchBookgTrue' | 'BtchBookgFalse'",
        requestedExecutionDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdUndoHandler =
  defineHandler({
    param: { '~standard': type({ payrollrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollrunsPayrollrunIdWagesheetsHandler =
  defineHandler({
    param: { '~standard': type({ payrollrunId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const patchProvidersEmployersPayrolladministrationsPayrolltaxreturnsHandler = defineHandler({
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(
      type({
        action: type("'confirm' | 'cancel'").describe(
          'The action to perform on the payroll tax return',
        ),
        id: type('string.uuid')
          .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
          .describe('The unique identifier of an object (GUID/UUID)'),
      }),
    ).array()['~standard'],
  },
})

export const patchProvidersEmployersPayrolladministrationsPayrolltaxreturnsMessageReferenceHandler =
  defineHandler({
    param: { '~standard': type({ messageReference: 'string' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        action: type("'confirm' | 'cancel'").describe(
          'The action to perform on the payroll tax return',
        ),
      })['~standard'],
    },
  })

export const postProvidersEmployersPayrolladministrationsPayrolltaxreturnsMessageReferenceSendresponsemessagebymessagereferenceHandler =
  defineHandler({
    param: { '~standard': type({ messageReference: 'string' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'responseMessageFile?': type('string').describe(
          'base64 encoded xml file of the response message',
        ),
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdHandler =
  defineHandler({
    param: { '~standard': type({ payrolltaxreturnId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdIdealHandler =
  defineHandler({
    param: { '~standard': type({ payrolltaxreturnId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdIdealPaymentStatusHandler =
  defineHandler({
    param: { '~standard': type({ payrolltaxreturnId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdMessageHandler =
  defineHandler({
    param: { '~standard': type({ payrolltaxreturnId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdOverviewHandler =
  defineHandler({
    param: { '~standard': type({ payrolltaxreturnId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersPayrolladministrationsPayrolltaxreturnsPayrolltaxreturnIdSendresponsemessageHandler =
  defineHandler({
    param: { '~standard': type({ payrolltaxreturnId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'responseMessageFile?': type('string').describe(
          'base64 encoded xml file of the response message',
        ),
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsUpapensiondeclarationsUpaPensionDeclarationIdHandler =
  defineHandler({
    param: { '~standard': type({ upaPensionDeclarationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const patchProvidersEmployersPayrolladministrationsUpapensiondeclarationsUpaPensionDeclarationIdHandler =
  defineHandler({
    param: { '~standard': type({ upaPensionDeclarationId: 'string' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        action: type("'confirm' | 'cancel'").describe(
          'The action to perform on the upa pensiondeclaration',
        ),
        id: 'unknown',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsUpapensiondeclarationsUpaPensionDeclarationIdMessageHandler =
  defineHandler({
    param: { '~standard': type({ upaPensionDeclarationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAccumulatedbasicjournalresultsreportHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        reportType: "'nonAggregated' | 'aggregatedPerGeneralLedgerAccount'",
        groupingType: "'perPeriod' | 'perDistributionUnit' | 'perPeriodPerDistributionUnit'",
        startPeriod: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        endPeriod: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAccumulationsandbalancesreportHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        reportType:
          "'baseForCalculationBalancesAtStartOfYear' | 'leaveBalancesAtStartOfYear' | 'leaveAccrualWithinYear'",
        reportYear: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'includeEmploymentsThatEndedBeforeStartOfTheYear?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAnnualpayrolltaxreturnreportHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        reportYear: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAnnualwagesheetreportHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'reportYear?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startPeriod?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'endPeriod?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdApgpensiondeclarationsHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdApgpensiondeclarationsInitiateHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAttachmentsofearningsreportHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        reportYear: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAuditTrailPayrollPeriodDataHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        startDate: type('string').and(/date/),
        endDate: type('string').and(/date/),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdAvailablepayrollcomponentsetsHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdDeviatingpremiumswabHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        reportYear: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdEmploymentPayrollDataAuditTrailHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        startDate: type('string').and(/date/),
        endDate: type('string').and(/date/),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdJournalrunsHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdJournalrunsInitiateHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollPeriodDataAuditTrailHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        startDate: type('string').and(/date/),
        endDate: type('string').and(/date/),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollPeriodsPayrollPeriodIdPayrollperioddataHandler =
  defineHandler({
    param: {
      '~standard': type({
        payrollAdministrationId: 'string.uuid',
        payrollPeriodId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        payslipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'payrollComponentSet?': 'string.uuid',
        'payrollComponentCategory?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrolladministrationsettingsreportHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        reportYear: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollcomponentsYearYearHandler =
  defineHandler({
    param: {
      '~standard': type({
        payrollAdministrationId: 'string.uuid',
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsCompareHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        payrollPeriodId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsInitialiseHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsMinimizedHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollperiodsPayrollPeriodIdPayrollresultsHandler =
  defineHandler({
    param: {
      '~standard': type({
        payrollAdministrationId: 'string.uuid',
        payrollPeriodId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'payrollComponents?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'payrollComponentSet?': 'string.uuid',
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollprocessoverviewHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        payrollPeriodIdStart: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'payrollPeriodIdEnd?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollrunsHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollrunsInitiateHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrollrunsPeriodIdInitiationvaluesHandler =
  defineHandler({
    param: {
      '~standard': type({ payrollAdministrationId: 'string', periodId: 'string' })['~standard'],
    },
    query: {
      '~standard': type({
        payrollrunId: 'string.uuid',
        payrollPeriodId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrolltaxreturnsHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrolltaxreturnsInitiateHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdPayrolltaxreturnsPayrolltaxreturnIdSepafileHandler =
  defineHandler({
    param: {
      '~standard': type({
        payrollAdministrationId: 'string.uuid',
        payrolltaxreturnId: 'string.uuid',
      })['~standard'],
    },
    query: {
      '~standard': type({
        requestedExecutionDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdPeriodreadyforpayrollHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdUpapensiondeclarationsHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersPayrolladministrationsPayrollAdministrationIdUpapensiondeclarationsInitiateHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdYearendstatementsHandler =
  defineHandler({
    param: { '~standard': type({ payrollAdministrationId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersPayrolladministrationsPayrollAdministrationIdYearendstatementsYearHandler =
  defineHandler({
    param: {
      '~standard': type({
        payrollAdministrationId: 'string.uuid',
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'includeEmployeeSelfService?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersUsersDownloadrequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersUsersDownloadrequestsHandler = defineHandler({
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersUsersDownloadrequestsDownloadRequestIdHandler = defineHandler({
  param: { '~standard': type({ downloadRequestId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const deleteProvidersEmployersUsersDownloadrequestsDownloadRequestIdHandler = defineHandler({
  param: { '~standard': type({ downloadRequestId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersEmployersUsersDownloadrequestsDownloadRequestIdFileHandler = defineHandler(
  {
    param: { '~standard': type({ downloadRequestId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  },
)

export const getProvidersEmployersUsersEmployerUserIdConfiguredexternaltenantHandler =
  defineHandler({
    param: { '~standard': type({ employerUserId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const patchProvidersEmployersUsersEmployerUserIdConfiguredexternaltenantHandler =
  defineHandler({
    param: { '~standard': type({ employerUserId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const deleteProvidersEmployersUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const patchProvidersEmployersUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersUsersUserIdEmployersHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersUsersUserIdIntegrationsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersUsersUserIdIntegrationsApplicationIdHandler = defineHandler({
  param: {
    '~standard': type({ userId: 'string.uuid', applicationId: 'string.uuid' })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const deleteProvidersEmployersUsersUserIdIntegrationsApplicationIdHandler = defineHandler({
  param: {
    '~standard': type({ userId: 'string.uuid', applicationId: 'string.uuid' })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersEmployersUsersUserIdIntegrationsApplicationIdLogoHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string.uuid', userId: 'string' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersUsersUserIdNotificationsettingsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const patchProvidersEmployersUsersUserIdNotificationsettingsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersWorkflowsWorkflowIdHandler = defineHandler({
  param: { '~standard': type({ workflowId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersWorkflowsWorkflowIdHandler = defineHandler({
  param: { '~standard': type({ workflowId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersWorkflowsWorkflowIdTransitionHandler = defineHandler({
  param: { '~standard': type({ workflowId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersEmployersWorkflowtriggermappingsWorkflowTriggerMappingIdHandler =
  defineHandler({
    param: { '~standard': type({ workflowTriggerMappingId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersWorkflowtriggermappingsWorkflowTriggerMappingIdHandler =
  defineHandler({
    param: { '~standard': type({ workflowTriggerMappingId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const deleteProvidersEmployersWorkflowtriggermappingsWorkflowTriggerMappingIdHandler =
  defineHandler({
    param: { '~standard': type({ workflowTriggerMappingId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  })

export const getProvidersEmployersEmployerIdHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEmployerIdHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const getProvidersEmployersEmployerIdActualorganizationalentitiesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'referenceDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdActualwagesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'referenceDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdActualworkinghoursHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'referenceDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdAdministrationsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdAnnouncementsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdApplicationsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdApplicationsApplicationIdUsersHandler = defineHandler({
  param: {
    '~standard': type({ employerId: 'string.uuid', applicationId: 'string.uuid' })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdAssessmentsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdAssignedworkflowsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdAuditTrailEmployeeDataHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      startDate: type('string').and(/date/),
      endDate: type('string').and(/date/),
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdAuthorizationsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdBenefitinkindtypesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdBenefitinkindtypesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdBillableitemsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdConceptemployeesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdConceptemployeesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdConceptemployeesSelfserviceHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdContractcodesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdContractcodesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdCustomfieldsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdCustomfieldsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdCustomholidaysHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdCustomholidaysHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdDashboardHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdDashboardLicensesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEmployerIdDashboardLicensesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const getProvidersEmployersEmployerIdDatanewbusinesstokenHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdDepartmentsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdDepartmentsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdDocumentsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdDocumentsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdDocumentsAuthorizationsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEmployerIdDocumentsAuthorizationsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(
      type({
        'canWrite?': type({
          'departmentManager?': 'boolean',
          'employee?': 'boolean',
          'employer?': 'boolean',
          'provider?': 'boolean',
        }).describe('This object describes the authorization per category for each role.\n'),
        'category?': type('string').describe('The category\n'),
        'isAuthorizaionEditRestricted?': type('boolean').describe(
          'Indicates whether the authorizations of the category can be edited or not.\n',
        ),
        'isTemplate?': type('boolean').describe('Indicates whether the category is a template.\n'),
      }),
    ).array()['~standard'],
  },
})

export const deleteProvidersEmployersEmployerIdDocumentsCompletedossierHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const postProvidersEmployersEmployerIdDocumentsCompletedossierInitiateHandler =
  defineHandler({
    param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployerIdDocumentsDocumentIdHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid', documentId: 'string' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/) })['~standard'],
  },
})

export const putProvidersEmployersEmployerIdDocumentsDocumentIdHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid', documentId: 'string' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const deleteProvidersEmployersEmployerIdDocumentsDocumentIdHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid', documentId: 'string' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersEmployersEmployerIdDocumentsDocumentIdAudittrailHandler = defineHandler({
  param: { '~standard': type({ documentId: 'string', employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdDocumenttemplatesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdDocumenttemplatesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdDocumenttemplatesDocumentIdHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid', documentId: 'string' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/) })['~standard'],
  },
})

export const putProvidersEmployersEmployerIdDocumenttemplatesDocumentIdHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid', documentId: 'string' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const deleteProvidersEmployersEmployerIdDocumenttemplatesDocumentIdHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid', documentId: 'string' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const postProvidersEmployersEmployerIdDocumenttemplatesDocumentIdGeneratedocumentsHandler =
  defineHandler({
    param: { '~standard': type({ employerId: 'string.uuid', documentId: 'string' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployerIdEducationfurtherindicationsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdEducationfurtherindicationsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdEducationtypesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdEducationtypesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdEmailidentitiesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdEmailidentitiesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdEmailidentitiesVerifyHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdEmailtemplatesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdEmailtemplatesEmailTemplateIdHandler = defineHandler({
  param: {
    '~standard': type({ employerId: 'string.uuid', emailTemplateId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      emailtemplateId: 'string.uuid',
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEmployerIdEmailtemplatesEmailTemplateIdHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string', emailTemplateId: 'string' })['~standard'] },
  query: { '~standard': type({ emailtemplateId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteProvidersEmployersEmployerIdEmailtemplatesEmailTemplateIdHandler = defineHandler(
  {
    param: { '~standard': type({ employerId: 'string', emailTemplateId: 'string' })['~standard'] },
    query: { '~standard': type({ emailtemplateId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) }))['~standard'],
    },
  },
)

export const getProvidersEmployersEmployerIdEmployeesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'x-reportinput?': 'string',
    })['~standard'],
  },
})

export const getProvidersEmployersEmployerIdEmployeesActualpartnersHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'referenceDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdEmployeesChildrenHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'referenceDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdEmployeesContactsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'referenceDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdEmployeesEmploymentsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdEmployeesEmploymentsWageProposalsHandler =
  defineHandler({
    param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsActualbenefitsanddeductionsHandler =
  defineHandler({
    param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'referenceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const postProvidersEmployersEmployerIdEmployeesEmploymentsBenefitsanddeductionsHandler =
  defineHandler({
    param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsCalendarAbsencesHandler =
  defineHandler({
    param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsCalendarAvailablehoursHandler =
  defineHandler({
    param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsCalendarLeaveHandler =
  defineHandler({
    param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsCalendarLeaverequestsHandler =
  defineHandler({
    param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsComprehensiveHandler =
  defineHandler({
    param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'referenceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsDeclarationsHandler = defineHandler(
  {
    param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  },
)

export const getProvidersEmployersEmployerIdEmployeesEmploymentsDeclarationsWithattachmentHandler =
  defineHandler({
    param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsLastmodifiedversionnumbersHandler =
  defineHandler({
    param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsLeaverequestsHandler =
  defineHandler({
    param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
    query: {
      '~standard': type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployerIdEmployeesEmploymentsMinimizedHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdEmployeesEmploymentsWagesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdEmployeesSelfserviceHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const patchProvidersEmployersEmployerIdEmployeesSelfserviceHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdEmploymenttemplatesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdExternaltenantsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdFunctionsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdFunctionsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdLeaveHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdLeaveProposedleavehoursHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'startDate?': type('string').and(/date/),
      'endDate?': type('string').and(/date/),
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdLeavePoliciesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdLeavePoliciesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const patchProvidersEmployersEmployerIdLeavePoliciesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdLeavebalancesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'referenceDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'leaveType?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdLeavebalancesGroupedHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'referenceDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'leaveType?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      groupBy: "'Department' | 'Function'",
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdLeavetypesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdLeavetypesLeaveTypeIdHandler = defineHandler({
  param: { '~standard': type({ leaveTypeId: 'string.uuid', employerId: 'string' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putProvidersEmployersEmployerIdLeavetypesLeaveTypeIdHandler = defineHandler({
  param: { '~standard': type({ leaveTypeId: 'string.uuid', employerId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const getProvidersEmployersEmployerIdLogoHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdLogoHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const deleteProvidersEmployersEmployerIdLogoHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getProvidersEmployersEmployerIdLogoVersionHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid', version: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdModulesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdNationalholidaysHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdNationalholidaysNationalHolidayIdHandler =
  defineHandler({
    param: {
      '~standard': type({ nationalHolidayId: 'string.uuid', employerId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
      })['~standard'],
    },
  })

export const putProvidersEmployersEmployerIdNationalholidaysNationalHolidayIdHandler =
  defineHandler({
    param: {
      '~standard': type({ nationalHolidayId: 'string.uuid', employerId: 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        authorization: type('string').and(/^Bearer\s[\w-]+$/),
        accept: 'string',
        'if-match?': 'string',
      })['~standard'],
    },
  })

export const getProvidersEmployersEmployerIdNotesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdNotesHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdNotificationsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdPayrolladministrationsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdProformaHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdProformaInitializeHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdProviderlogoHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdProviderlogoVersionHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid', version: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdUseraccessibledepartmentsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdUsersHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdUsersHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdUsersDepartmentsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdUsersInviteHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdUsersLinkHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdUsersUserIdAuthorizationsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid', userId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const patchProvidersEmployersEmployerIdUsersUserIdAuthorizationsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid', userId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const patchProvidersEmployersEmployerIdUsersUserIdDepartmentsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid', userId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(
      type({
        'action?': type("'link' | 'unlink'").describe('The action to perform.'),
        'departmentId?': type('string.uuid')
          .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
          .describe('The unique identifier (GUID/UUID) of the department'),
        'hasAccessToSubDepartments?': type('boolean').describe(
          'Indicates whether the user will have access to departments that are configured as sub-departments of the selected department.',
        ),
      }),
    ).array()['~standard'],
  },
})

export const getProvidersEmployersEmployerIdWorkflowsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersEmployersEmployerIdWorkflowtriggermappingsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersEmployersEmployerIdWorkflowtriggermappingsHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersLeavePoliciesLeavePolicyIdHandler = defineHandler({
  param: { '~standard': type({ leavePolicyId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersLeavePoliciesLeavePolicyIdAgebasedleaveHandler = defineHandler({
  param: { '~standard': type({ leavePolicyId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersLeavePoliciesLeavePolicyIdWagebasedleaveHandler = defineHandler({
  param: { '~standard': type({ leavePolicyId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersLeavePoliciesLeavePolicyIdYearsofservicebasedleaveHandler = defineHandler({
  param: { '~standard': type({ leavePolicyId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersNotificationsetsNotificationSetIdHandler = defineHandler({
  param: { '~standard': type({ notificationSetId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersUsersProviderUserIdConfiguredexternaltenantHandler = defineHandler({
  param: { '~standard': type({ providerUserId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({ 'filter?': 'string', 'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/) })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const patchProvidersUsersProviderUserIdConfiguredexternaltenantHandler = defineHandler({
  param: { '~standard': type({ providerUserId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersProviderIdApplicationsetsHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersProviderIdApplicationsetsHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersProviderIdAuthorizationsHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersProviderIdAuthorizationsetsHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersProviderIdBillableitemsHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersProviderIdEmailidentitiesHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersProviderIdEmailidentitiesHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersProviderIdEmailidentitiesVerifyHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersProviderIdEmailtemplatesHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersProviderIdEmailtemplatesEmailTemplateIdHandler = defineHandler({
  param: {
    '~standard': type({ providerId: 'string.uuid', emailTemplateId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      emailtemplateId: 'string.uuid',
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postProvidersProviderIdEmployersHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersProviderIdExternaltenantsHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersProviderIdLeavePoliciesHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersProviderIdLogoHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersProviderIdLogoVersionHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string.uuid', version: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersProviderIdNotificationsetsHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getProvidersProviderIdPayrollprocessstatusHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      payrollPeriodId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getQwoaterEmployersHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getRdwservicesAdditionaltaxliabilityHandler = defineHandler({
  query: { '~standard': type({ licensePlateNumber: 'string' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getUserHandler = defineHandler({
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putUserHandler = defineHandler({
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getUserFiltersettingsEmployerIdHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const putUserFiltersettingsEmployerIdHandler = defineHandler({
  param: { '~standard': type({ employerId: 'string' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getUserPhotoHandler = defineHandler({
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postUserPhotoHandler = defineHandler({
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const deleteUserPhotoHandler = defineHandler({
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const putUsersApplicationsetsApplicationSetIdHandler = defineHandler({
  param: { '~standard': type({ applicationSetId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
})

export const deleteUsersApplicationsetsApplicationSetIdHandler = defineHandler({
  param: { '~standard': type({ applicationSetId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      authorization: type('string').and(/^Bearer\s[\w-]+$/),
      accept: 'string',
      'if-match?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) }))['~standard'],
  },
})

export const getUsersInitiatedworkflowsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getUsersIntegrationsHandler = defineHandler({
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getUsersUserIdApplicationsetsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const postUsersUserIdApplicationsetsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getUsersUserIdYourcampusurlHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getWageprojectionCladataCollectiveLaborAgreementIdHandler = defineHandler({
  param: { '~standard': type({ collectiveLaborAgreementId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})

export const getWageprojectionCollectivelaboragreementsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' })[
      '~standard'
    ],
  },
})
