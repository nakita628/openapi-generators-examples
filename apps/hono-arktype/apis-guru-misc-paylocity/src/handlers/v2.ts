import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AddClientSecretSchema,
  AdditionalRateSchema,
  BenefitSetupSchema,
  EarningSchema,
  EmergencyContactSchema,
  EmployeeSchema,
  LocalTaxSchema,
  NonPrimaryStateTaxSchema,
  SensitiveDataSchema,
  StagedEmployeeSchema,
  StateTaxSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/companies/:companyId/codes/:codeResource',
    sValidator('param', type({ companyId: 'string', codeResource: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/customfields/:category',
    sValidator('param', type({ companyId: 'string', category: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/companies/:companyId/employees',
    sValidator('param', type({ companyId: 'string' })),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/',
    sValidator('param', type({ companyId: 'string' })),
    sValidator(
      'query',
      type({
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagenumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'includetotalcount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId',
    sValidator('param', type({ companyId: 'string', employeeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/companies/:companyId/employees/:employeeId',
    sValidator('param', type({ companyId: 'string', employeeId: 'string' })),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/additionalRates',
    sValidator('param', type({ companyId: 'string', employeeId: 'string' })),
    sValidator('json', AdditionalRateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/benefitSetup',
    sValidator('param', type({ companyId: 'string', employeeId: 'string' })),
    sValidator('json', BenefitSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/directDeposit',
    sValidator('param', type({ companyId: 'string', employeeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/earnings',
    sValidator('param', type({ companyId: 'string', employeeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/earnings',
    sValidator('param', type({ companyId: 'string', employeeId: 'string' })),
    sValidator('json', EarningSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode',
    sValidator('param', type({ companyId: 'string', employeeId: 'string', earningCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode/:startDate',
    sValidator(
      'param',
      type({
        companyId: 'string',
        employeeId: 'string',
        earningCode: 'string',
        startDate: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode/:startDate',
    sValidator(
      'param',
      type({
        companyId: 'string',
        employeeId: 'string',
        earningCode: 'string',
        startDate: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/emergencyContacts',
    sValidator('param', type({ companyId: 'string', employeeId: 'string' })),
    sValidator('json', EmergencyContactSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes',
    sValidator('param', type({ companyId: 'string', employeeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes',
    sValidator('param', type({ companyId: 'string', employeeId: 'string' })),
    sValidator('json', LocalTaxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes/:taxCode',
    sValidator('param', type({ companyId: 'string', employeeId: 'string', taxCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes/:taxCode',
    sValidator('param', type({ companyId: 'string', employeeId: 'string', taxCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/nonprimaryStateTax',
    sValidator('param', type({ companyId: 'string', employeeId: 'string' })),
    sValidator('json', NonPrimaryStateTaxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/details/:year',
    sValidator('param', type({ companyId: 'string', employeeId: 'string', year: 'string' })),
    sValidator(
      'query',
      type({
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagenumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'includetotalcount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'codegroup?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/details/:year/:checkDate',
    sValidator(
      'param',
      type({ companyId: 'string', employeeId: 'string', year: 'string', checkDate: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagenumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'includetotalcount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'codegroup?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/summary/:year',
    sValidator('param', type({ companyId: 'string', employeeId: 'string', year: 'string' })),
    sValidator(
      'query',
      type({
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagenumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'includetotalcount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'codegroup?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/summary/:year/:checkDate',
    sValidator(
      'param',
      type({ companyId: 'string', employeeId: 'string', year: 'string', checkDate: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagenumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'includetotalcount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'codegroup?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/primaryStateTax',
    sValidator('param', type({ companyId: 'string', employeeId: 'string' })),
    sValidator('json', StateTaxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/sensitivedata',
    sValidator('param', type({ companyId: 'string', employeeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/sensitivedata',
    sValidator('param', type({ companyId: 'string', employeeId: 'string' })),
    sValidator('json', SensitiveDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/openapi',
    sValidator('param', type({ companyId: 'string' })),
    sValidator('header', type({ authorization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/credentials/secrets', sValidator('json', AddClientSecretSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/weblinkstaging/companies/:companyId/employees/newemployees',
    sValidator('param', type({ companyId: 'string' })),
    sValidator('json', StagedEmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
