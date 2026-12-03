import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ companyId: z.string(), codeResource: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/customfields/:category',
    sValidator('param', z.object({ companyId: z.string(), category: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/companies/:companyId/employees',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator(
      'query',
      z.object({
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagenumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        includetotalcount: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId',
    sValidator('param', z.object({ companyId: z.string(), employeeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/companies/:companyId/employees/:employeeId',
    sValidator('param', z.object({ companyId: z.string(), employeeId: z.string() })),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/additionalRates',
    sValidator('param', z.object({ companyId: z.string(), employeeId: z.string() })),
    sValidator('json', AdditionalRateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/benefitSetup',
    sValidator('param', z.object({ companyId: z.string(), employeeId: z.string() })),
    sValidator('json', BenefitSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/directDeposit',
    sValidator('param', z.object({ companyId: z.string(), employeeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/earnings',
    sValidator('param', z.object({ companyId: z.string(), employeeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/earnings',
    sValidator('param', z.object({ companyId: z.string(), employeeId: z.string() })),
    sValidator('json', EarningSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode',
    sValidator(
      'param',
      z.object({ companyId: z.string(), employeeId: z.string(), earningCode: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode/:startDate',
    sValidator(
      'param',
      z.object({
        companyId: z.string(),
        employeeId: z.string(),
        earningCode: z.string(),
        startDate: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode/:startDate',
    sValidator(
      'param',
      z.object({
        companyId: z.string(),
        employeeId: z.string(),
        earningCode: z.string(),
        startDate: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/emergencyContacts',
    sValidator('param', z.object({ companyId: z.string(), employeeId: z.string() })),
    sValidator('json', EmergencyContactSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes',
    sValidator('param', z.object({ companyId: z.string(), employeeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes',
    sValidator('param', z.object({ companyId: z.string(), employeeId: z.string() })),
    sValidator('json', LocalTaxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes/:taxCode',
    sValidator(
      'param',
      z.object({ companyId: z.string(), employeeId: z.string(), taxCode: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes/:taxCode',
    sValidator(
      'param',
      z.object({ companyId: z.string(), employeeId: z.string(), taxCode: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/nonprimaryStateTax',
    sValidator('param', z.object({ companyId: z.string(), employeeId: z.string() })),
    sValidator('json', NonPrimaryStateTaxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/details/:year',
    sValidator(
      'param',
      z.object({ companyId: z.string(), employeeId: z.string(), year: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagenumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        includetotalcount: z.stringbool().exactOptional(),
        codegroup: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/details/:year/:checkDate',
    sValidator(
      'param',
      z.object({
        companyId: z.string(),
        employeeId: z.string(),
        year: z.string(),
        checkDate: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagenumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        includetotalcount: z.stringbool().exactOptional(),
        codegroup: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/summary/:year',
    sValidator(
      'param',
      z.object({ companyId: z.string(), employeeId: z.string(), year: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagenumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        includetotalcount: z.stringbool().exactOptional(),
        codegroup: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/summary/:year/:checkDate',
    sValidator(
      'param',
      z.object({
        companyId: z.string(),
        employeeId: z.string(),
        year: z.string(),
        checkDate: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagenumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        includetotalcount: z.stringbool().exactOptional(),
        codegroup: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/primaryStateTax',
    sValidator('param', z.object({ companyId: z.string(), employeeId: z.string() })),
    sValidator('json', StateTaxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/sensitivedata',
    sValidator('param', z.object({ companyId: z.string(), employeeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/sensitivedata',
    sValidator('param', z.object({ companyId: z.string(), employeeId: z.string() })),
    sValidator('json', SensitiveDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/openapi',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator('header', z.object({ authorization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/credentials/secrets', sValidator('json', AddClientSecretSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/weblinkstaging/companies/:companyId/employees/newemployees',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator('json', StagedEmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
