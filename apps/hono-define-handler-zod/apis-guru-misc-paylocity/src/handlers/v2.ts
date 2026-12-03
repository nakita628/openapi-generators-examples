import { Hono } from 'hono'
import {
  getV2CompaniesCompanyIdCodesCodeResourceHandler,
  getV2CompaniesCompanyIdCustomfieldsCategoryHandler,
  postV2CompaniesCompanyIdEmployeesHandler,
  getV2CompaniesCompanyIdEmployeesIndexHandler,
  getV2CompaniesCompanyIdEmployeesEmployeeIdHandler,
  patchV2CompaniesCompanyIdEmployeesEmployeeIdHandler,
  putV2CompaniesCompanyIdEmployeesEmployeeIdAdditionalRatesHandler,
  putV2CompaniesCompanyIdEmployeesEmployeeIdBenefitSetupHandler,
  getV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositHandler,
  getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsHandler,
  putV2CompaniesCompanyIdEmployeesEmployeeIdEarningsHandler,
  getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeHandler,
  getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateHandler,
  deleteV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateHandler,
  putV2CompaniesCompanyIdEmployeesEmployeeIdEmergencyContactsHandler,
  getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesHandler,
  postV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesHandler,
  getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeHandler,
  deleteV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeHandler,
  putV2CompaniesCompanyIdEmployeesEmployeeIdNonprimaryStateTaxHandler,
  getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearHandler,
  getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateHandler,
  getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearHandler,
  getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateHandler,
  putV2CompaniesCompanyIdEmployeesEmployeeIdPrimaryStateTaxHandler,
  getV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataHandler,
  putV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataHandler,
  getV2CompaniesCompanyIdOpenapiHandler,
  postV2CredentialsSecretsHandler,
  postV2WeblinkstagingCompaniesCompanyIdEmployeesNewemployeesHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/companies/:companyId/codes/:codeResource',
    getV2CompaniesCompanyIdCodesCodeResourceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/companies/:companyId/customfields/:category',
    getV2CompaniesCompanyIdCustomfieldsCategoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/companies/:companyId/employees',
    postV2CompaniesCompanyIdEmployeesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/companies/:companyId/employees/',
    getV2CompaniesCompanyIdEmployeesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId',
    getV2CompaniesCompanyIdEmployeesEmployeeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/companies/:companyId/employees/:employeeId',
    patchV2CompaniesCompanyIdEmployeesEmployeeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/additionalRates',
    putV2CompaniesCompanyIdEmployeesEmployeeIdAdditionalRatesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/benefitSetup',
    putV2CompaniesCompanyIdEmployeesEmployeeIdBenefitSetupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/directDeposit',
    getV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/earnings',
    getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/earnings',
    putV2CompaniesCompanyIdEmployeesEmployeeIdEarningsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode',
    getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode/:startDate',
    getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode/:startDate',
    deleteV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/emergencyContacts',
    putV2CompaniesCompanyIdEmployeesEmployeeIdEmergencyContactsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes',
    getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes',
    postV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes/:taxCode',
    getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes/:taxCode',
    deleteV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/nonprimaryStateTax',
    putV2CompaniesCompanyIdEmployeesEmployeeIdNonprimaryStateTaxHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/details/:year',
    getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/details/:year/:checkDate',
    getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/summary/:year',
    getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/summary/:year/:checkDate',
    getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/primaryStateTax',
    putV2CompaniesCompanyIdEmployeesEmployeeIdPrimaryStateTaxHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/sensitivedata',
    getV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/sensitivedata',
    putV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/companies/:companyId/openapi',
    getV2CompaniesCompanyIdOpenapiHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/credentials/secrets',
    postV2CredentialsSecretsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/weblinkstaging/companies/:companyId/employees/newemployees',
    postV2WeblinkstagingCompaniesCompanyIdEmployeesNewemployeesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
