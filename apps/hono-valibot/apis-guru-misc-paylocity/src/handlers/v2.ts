import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ companyId: v.string(), codeResource: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/customfields/:category',
    sValidator('param', v.object({ companyId: v.string(), category: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/companies/:companyId/employees',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagenumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          includetotalcount: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId',
    sValidator('param', v.object({ companyId: v.string(), employeeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/companies/:companyId/employees/:employeeId',
    sValidator('param', v.object({ companyId: v.string(), employeeId: v.string() })),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/additionalRates',
    sValidator('param', v.object({ companyId: v.string(), employeeId: v.string() })),
    sValidator('json', AdditionalRateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/benefitSetup',
    sValidator('param', v.object({ companyId: v.string(), employeeId: v.string() })),
    sValidator('json', BenefitSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/directDeposit',
    sValidator('param', v.object({ companyId: v.string(), employeeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/earnings',
    sValidator('param', v.object({ companyId: v.string(), employeeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/earnings',
    sValidator('param', v.object({ companyId: v.string(), employeeId: v.string() })),
    sValidator('json', EarningSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode',
    sValidator(
      'param',
      v.object({ companyId: v.string(), employeeId: v.string(), earningCode: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode/:startDate',
    sValidator(
      'param',
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        earningCode: v.string(),
        startDate: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode/:startDate',
    sValidator(
      'param',
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        earningCode: v.string(),
        startDate: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/emergencyContacts',
    sValidator('param', v.object({ companyId: v.string(), employeeId: v.string() })),
    sValidator('json', EmergencyContactSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes',
    sValidator('param', v.object({ companyId: v.string(), employeeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes',
    sValidator('param', v.object({ companyId: v.string(), employeeId: v.string() })),
    sValidator('json', LocalTaxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes/:taxCode',
    sValidator(
      'param',
      v.object({ companyId: v.string(), employeeId: v.string(), taxCode: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes/:taxCode',
    sValidator(
      'param',
      v.object({ companyId: v.string(), employeeId: v.string(), taxCode: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/nonprimaryStateTax',
    sValidator('param', v.object({ companyId: v.string(), employeeId: v.string() })),
    sValidator('json', NonPrimaryStateTaxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/details/:year',
    sValidator(
      'param',
      v.object({ companyId: v.string(), employeeId: v.string(), year: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagenumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          includetotalcount: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          codegroup: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/details/:year/:checkDate',
    sValidator(
      'param',
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        year: v.string(),
        checkDate: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagenumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          includetotalcount: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          codegroup: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/summary/:year',
    sValidator(
      'param',
      v.object({ companyId: v.string(), employeeId: v.string(), year: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagenumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          includetotalcount: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          codegroup: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/summary/:year/:checkDate',
    sValidator(
      'param',
      v.object({
        companyId: v.string(),
        employeeId: v.string(),
        year: v.string(),
        checkDate: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagenumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          includetotalcount: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          codegroup: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/primaryStateTax',
    sValidator('param', v.object({ companyId: v.string(), employeeId: v.string() })),
    sValidator('json', StateTaxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/sensitivedata',
    sValidator('param', v.object({ companyId: v.string(), employeeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/sensitivedata',
    sValidator('param', v.object({ companyId: v.string(), employeeId: v.string() })),
    sValidator('json', SensitiveDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/openapi',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator('header', v.object({ authorization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/credentials/secrets', sValidator('json', AddClientSecretSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/weblinkstaging/companies/:companyId/employees/newemployees',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator('json', StagedEmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
