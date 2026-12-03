import { Elysia, t } from 'elysia'
import {
  AddClientSecretSchema,
  AdditionalRateSchema,
  BenefitSetupSchema,
  ClientCredentialsResponseSchema,
  CompanyCodesSchema,
  CustomFieldDefinitionSchema,
  DirectDepositSchema,
  EarningSchema,
  EmergencyContactSchema,
  EmployeeSchema,
  EmployeeIdResponseSchema,
  EmployeeInfoSchema,
  ErrorSchema,
  LocalTaxSchema,
  NonPrimaryStateTaxSchema,
  PayStatementDetailsSchema,
  PayStatementSummarySchema,
  SensitiveDataSchema,
  StagedEmployeeSchema,
  StateTaxSchema,
  TrackingNumberResponseSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    AddClientSecret: AddClientSecretSchema,
    AdditionalRate: AdditionalRateSchema,
    BenefitSetup: BenefitSetupSchema,
    ClientCredentialsResponse: ClientCredentialsResponseSchema,
    CompanyCodes: CompanyCodesSchema,
    CustomFieldDefinition: CustomFieldDefinitionSchema,
    DirectDeposit: DirectDepositSchema,
    Earning: EarningSchema,
    EmergencyContact: EmergencyContactSchema,
    Employee: EmployeeSchema,
    EmployeeIdResponse: EmployeeIdResponseSchema,
    EmployeeInfo: EmployeeInfoSchema,
    Error: ErrorSchema,
    LocalTax: LocalTaxSchema,
    NonPrimaryStateTax: NonPrimaryStateTaxSchema,
    PayStatementDetails: PayStatementDetailsSchema,
    PayStatementSummary: PayStatementSummarySchema,
    SensitiveData: SensitiveDataSchema,
    StagedEmployee: StagedEmployeeSchema,
    StateTax: StateTaxSchema,
    TrackingNumberResponse: TrackingNumberResponseSchema,
  })
  .get('/v2/companies/:companyId/codes/:codeResource', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetAllCompanyCodesAndDescriptionsByResourceParams,
    response: {
      200: V2Model.GetAllCompanyCodesAndDescriptionsByResourceResponse200,
      401: t.Void(),
      403: t.Void(),
      404: V2Model.GetAllCompanyCodesAndDescriptionsByResourceResponse404,
      429: t.Void(),
      500: V2Model.GetAllCompanyCodesAndDescriptionsByResourceResponse500,
    },
    detail: {
      tags: ['Company Codes'],
      summary: 'Get All Company Codes',
      description: 'Get All Company Codes for the selected company and resource',
      operationId: 'Get All Company Codes and Descriptions by Resource',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .get('/v2/companies/:companyId/customfields/:category', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetAllCustomFieldsByCategoryParams,
    response: {
      200: V2Model.GetAllCustomFieldsByCategoryResponse200,
      401: t.Void(),
      403: t.Void(),
      404: V2Model.GetAllCustomFieldsByCategoryResponse404,
      429: t.Void(),
      500: V2Model.GetAllCustomFieldsByCategoryResponse500,
    },
    detail: {
      tags: ['Custom Fields'],
      summary: 'Get All Custom Fields',
      description: 'Get All Custom Fields for the selected company',
      operationId: 'Get All Custom Fields by category',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .post('/v2/companies/:companyId/employees', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.AddEmployeeParams,
    body: 'Employee',
    response: {
      201: 'EmployeeIdResponse',
      400: V2Model.AddEmployeeResponse400,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: V2Model.AddEmployeeResponse500,
    },
    detail: {
      tags: ['Employee'],
      summary: 'Add new employee',
      description:
        'New Employee API sends new employee data directly to Web Pay. Companies who use the New Hire Template in Web Pay may require additional fields when hiring employees. New Employee API Requests will honor these required fields.',
      operationId: 'Add employee',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .get('/v2/companies/:companyId/employees', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetAllEmployeesParams,
    query: V2Model.GetAllEmployeesQuery,
    response: {
      200: V2Model.GetAllEmployeesResponse200,
      401: t.Void(),
      403: t.Void(),
      404: V2Model.GetAllEmployeesResponse404,
      429: t.Void(),
      500: V2Model.GetAllEmployeesResponse500,
    },
    detail: {
      tags: ['Employee'],
      summary: 'Get all employees',
      description:
        'Get All Employees API will return employee data currently available in Web Pay.',
      operationId: 'Get all employees',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .get('/v2/companies/:companyId/employees/:employeeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetEmployeeParams,
    response: {
      200: 'Employee',
      401: t.Void(),
      403: t.Void(),
      404: V2Model.GetEmployeeResponse404,
      429: t.Void(),
      500: V2Model.GetEmployeeResponse500,
    },
    detail: {
      tags: ['Employee'],
      summary: 'Get employee',
      description: 'Get Employee API will return employee data currently available in Web Pay.',
      operationId: 'Get employee',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .patch('/v2/companies/:companyId/employees/:employeeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateEmployeeParams,
    body: 'Employee',
    response: {
      200: t.Void(),
      400: V2Model.UpdateEmployeeResponse400,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: V2Model.UpdateEmployeeResponse500,
    },
    detail: {
      tags: ['Employee'],
      summary: 'Update employee',
      description: 'Update Employee API will update existing employee data in WebPay.',
      operationId: 'Update employee',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .put('/v2/companies/:companyId/employees/:employeeId/additionalRates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.AddOrUpdateAdditionalRatesParams,
    body: 'AdditionalRate',
    response: {
      200: t.Void(),
      400: V2Model.AddOrUpdateAdditionalRatesResponse400,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: V2Model.AddOrUpdateAdditionalRatesResponse500,
    },
    detail: {
      tags: ['Additional Rates'],
      summary: 'Add/update additional rates',
      description:
        'Sends new or updated employee additional rates information directly to Web Pay.',
      operationId: 'Add or update additional rates',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .put('/v2/companies/:companyId/employees/:employeeId/benefitSetup', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateOrAddEmployeeBenefitSetupParams,
    body: 'BenefitSetup',
    response: {
      200: t.Void(),
      400: V2Model.UpdateOrAddEmployeeBenefitSetupResponse400,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: V2Model.UpdateOrAddEmployeeBenefitSetupResponse500,
    },
    detail: {
      tags: ['Employee Benefit Setup'],
      summary: "Add/update employee's benefit setup",
      description: 'Sends new or updated employee benefit setup information directly to Web Pay.',
      operationId: 'Update or add employee benefit setup',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .get('/v2/companies/:companyId/employees/:employeeId/directDeposit', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetAllDirectDepositParams,
    response: {
      200: V2Model.GetAllDirectDepositResponse200,
      401: t.Void(),
      403: t.Void(),
      404: V2Model.GetAllDirectDepositResponse404,
      429: t.Void(),
      500: V2Model.GetAllDirectDepositResponse500,
    },
    detail: {
      tags: ['Direct Deposit'],
      summary: 'Get All Direct Deposit',
      description:
        'Get All Direct Deposit returns main direct deposit and all additional direct depositsfor the selected employee.',
      operationId: 'Get All Direct Deposit',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .get('/v2/companies/:companyId/employees/:employeeId/earnings', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetAllEarningsParams,
    response: {
      200: V2Model.GetAllEarningsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
      500: V2Model.GetAllEarningsResponse500,
    },
    detail: {
      tags: ['Earnings'],
      summary: 'Get All Earnings',
      description: 'Get All Earnings returns all earnings for the selected employee.',
      operationId: 'Get All Earnings',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .put('/v2/companies/:companyId/employees/:employeeId/earnings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.AddOrUpdateAnEmployeeEarningParams,
    body: 'Earning',
    response: {
      200: t.Void(),
      400: V2Model.AddOrUpdateAnEmployeeEarningResponse400,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: V2Model.AddOrUpdateAnEmployeeEarningResponse500,
    },
    detail: {
      tags: ['Earnings'],
      summary: 'Add/Update Earning',
      description:
        'Add/Update Earning API sends new or updated employee earnings information directly to Web Pay.',
      operationId: 'Add or update an employee earning',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .get('/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetEarningsByEarningCodeParams,
    response: {
      200: V2Model.GetEarningsByEarningCodeResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
      500: V2Model.GetEarningsByEarningCodeResponse500,
    },
    detail: {
      tags: ['Earnings'],
      summary: 'Get Earnings by Earning Code',
      description:
        'Get Earnings returns all earnings with the provided earning code for the selected employee.',
      operationId: 'Get Earnings by Earning Code',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .get(
    '/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode/:startDate',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V2Model.GetEarningByEarningCodeAndStartDateParams,
      response: {
        200: 'Earning',
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        429: t.Void(),
        500: V2Model.GetEarningByEarningCodeAndStartDateResponse500,
      },
      detail: {
        tags: ['Earnings'],
        summary: 'Get Earning by Earning Code and Start Date',
        description:
          'Get Earnings returns the single earning with the provided earning code and start date for the selected employee.',
        operationId: 'Get Earning by Earning Code and Start Date',
        security: [{ paylocity_auth: ['WebLinkAPI'] }],
      },
    },
  )
  .delete(
    '/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode/:startDate',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V2Model.DeleteEarningByEarningCodeAndStartDateParams,
      response: {
        204: t.Void(),
        400: V2Model.DeleteEarningByEarningCodeAndStartDateResponse400,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        429: t.Void(),
        500: V2Model.DeleteEarningByEarningCodeAndStartDateResponse500,
      },
      detail: {
        tags: ['Earnings'],
        summary: 'Delete Earning by Earning Code and Start Date',
        description: 'Delete Earning by Earning Code and Start Date',
        operationId: 'Delete Earning by Earning Code and Start Date',
        security: [{ paylocity_auth: ['WebLinkAPI'] }],
      },
    },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/emergencyContacts',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.AddOrUpdateEmergencyContactsParams,
      body: 'EmergencyContact',
      response: {
        200: t.Void(),
        400: V2Model.AddOrUpdateEmergencyContactsResponse400,
        401: t.Void(),
        403: t.Void(),
        429: t.Void(),
        500: V2Model.AddOrUpdateEmergencyContactsResponse500,
      },
      detail: {
        tags: ['Emergency Contacts'],
        summary: 'Add/update emergency contacts',
        description: 'Sends new or updated employee emergency contacts directly to Web Pay.',
        operationId: 'Add or update emergency contacts',
        security: [{ paylocity_auth: ['WebLinkAPI'] }],
      },
    },
  )
  .get('/v2/companies/:companyId/employees/:employeeId/localTaxes', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetAllLocalTaxesParams,
    response: {
      200: V2Model.GetAllLocalTaxesResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
      500: V2Model.GetAllLocalTaxesResponse500,
    },
    detail: {
      tags: ['Local Taxes'],
      summary: 'Get all local taxes',
      description: 'Returns all local taxes for the selected employee.',
      operationId: 'Get all local taxes',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .post('/v2/companies/:companyId/employees/:employeeId/localTaxes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.AddLocalTaxParams,
    body: 'LocalTax',
    response: {
      201: t.Void(),
      400: V2Model.AddLocalTaxResponse400,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: V2Model.AddLocalTaxResponse500,
    },
    detail: {
      tags: ['Local Taxes'],
      summary: 'Add new local tax',
      description: 'Sends new employee local tax information directly to Web Pay.',
      operationId: 'Add local tax',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .get('/v2/companies/:companyId/employees/:employeeId/localTaxes/:taxCode', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetLocalTaxByTaxCodeParams,
    response: {
      200: V2Model.GetLocalTaxByTaxCodeResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
      500: V2Model.GetLocalTaxByTaxCodeResponse500,
    },
    detail: {
      tags: ['Local Taxes'],
      summary: 'Get local taxes by tax code',
      description: 'Returns all local taxes with the provided tax code for the selected employee.',
      operationId: 'Get local tax by tax code',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .delete(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes/:taxCode',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V2Model.DeleteLocalTaxByTaxCodeParams,
      response: {
        204: t.Void(),
        400: V2Model.DeleteLocalTaxByTaxCodeResponse400,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        429: t.Void(),
        500: V2Model.DeleteLocalTaxByTaxCodeResponse500,
      },
      detail: {
        tags: ['Local Taxes'],
        summary: 'Delete local tax by tax code',
        description: 'Delete local tax by tax code',
        operationId: 'Delete local tax by tax code',
        security: [{ paylocity_auth: ['WebLinkAPI'] }],
      },
    },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/nonprimaryStateTax',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.AddOrUpdateNonPrimaryStateTaxParams,
      body: 'NonPrimaryStateTax',
      response: {
        200: t.Void(),
        400: V2Model.AddOrUpdateNonPrimaryStateTaxResponse400,
        401: t.Void(),
        403: t.Void(),
        429: t.Void(),
        500: V2Model.AddOrUpdateNonPrimaryStateTaxResponse500,
      },
      detail: {
        tags: ['Non-Primary State Tax'],
        summary: 'Add/update non-primary state tax',
        description:
          'Sends new or updated employee non-primary state tax information directly to Web Pay.',
        operationId: 'Add or update non-primary state tax',
        security: [{ paylocity_auth: ['WebLinkAPI'] }],
      },
    },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/details/:year',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.GetsEmployeePayStatementDetailDataBasedOnTheSpecifiedYearParams,
      query: V2Model.GetsEmployeePayStatementDetailDataBasedOnTheSpecifiedYearQuery,
      response: {
        200: V2Model.GetsEmployeePayStatementDetailDataBasedOnTheSpecifiedYearResponse200,
        401: t.Void(),
        403: t.Void(),
        404: V2Model.GetsEmployeePayStatementDetailDataBasedOnTheSpecifiedYearResponse404,
        429: t.Void(),
        500: V2Model.GetsEmployeePayStatementDetailDataBasedOnTheSpecifiedYearResponse500,
      },
      detail: {
        tags: ['PayStatements'],
        summary: 'Get employee pay statement details data for the specified year.',
        description:
          'Get pay statement details API will return employee pay statement details data currently available in Web Pay for the specified year.',
        operationId: 'Gets employee pay statement detail data based on the specified year',
        security: [{ paylocity_auth: ['WebLinkAPI'] }],
      },
    },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/details/:year/:checkDate',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.GetsEmployeePayStatementDetailDataBasedOnTheSpecifiedYearAndCheckDateParams,
      query: V2Model.GetsEmployeePayStatementDetailDataBasedOnTheSpecifiedYearAndCheckDateQuery,
      response: {
        200: V2Model.GetsEmployeePayStatementDetailDataBasedOnTheSpecifiedYearAndCheckDateResponse200,
        401: t.Void(),
        403: t.Void(),
        404: V2Model.GetsEmployeePayStatementDetailDataBasedOnTheSpecifiedYearAndCheckDateResponse404,
        429: t.Void(),
        500: V2Model.GetsEmployeePayStatementDetailDataBasedOnTheSpecifiedYearAndCheckDateResponse500,
      },
      detail: {
        tags: ['PayStatements'],
        summary: 'Get employee pay statement details data for the specified year and check date.',
        description:
          'Get pay statement details API will return employee pay statement detail data currently available in Web Pay for the specified year and check date.',
        operationId:
          'Gets employee pay statement detail data based on the specified year and check date',
        security: [{ paylocity_auth: ['WebLinkAPI'] }],
      },
    },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/summary/:year',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.GetsEmployeePayStatementSummaryDataBasedOnTheSpecifiedYearParams,
      query: V2Model.GetsEmployeePayStatementSummaryDataBasedOnTheSpecifiedYearQuery,
      response: {
        200: V2Model.GetsEmployeePayStatementSummaryDataBasedOnTheSpecifiedYearResponse200,
        401: t.Void(),
        403: t.Void(),
        404: V2Model.GetsEmployeePayStatementSummaryDataBasedOnTheSpecifiedYearResponse404,
        429: t.Void(),
        500: V2Model.GetsEmployeePayStatementSummaryDataBasedOnTheSpecifiedYearResponse500,
      },
      detail: {
        tags: ['PayStatements'],
        summary: 'Get employee pay statement summary data for the specified year.',
        description:
          'Get pay statement summary API will return employee pay statement summary data currently available in Web Pay for the specified year.',
        operationId: 'Gets employee pay statement summary data based on the specified year',
        security: [{ paylocity_auth: ['WebLinkAPI'] }],
      },
    },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/summary/:year/:checkDate',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.GetsEmployeePayStatementSummaryDataBasedOnTheSpecifiedYearAndCheckDateParams,
      query: V2Model.GetsEmployeePayStatementSummaryDataBasedOnTheSpecifiedYearAndCheckDateQuery,
      response: {
        200: V2Model.GetsEmployeePayStatementSummaryDataBasedOnTheSpecifiedYearAndCheckDateResponse200,
        401: t.Void(),
        403: t.Void(),
        404: V2Model.GetsEmployeePayStatementSummaryDataBasedOnTheSpecifiedYearAndCheckDateResponse404,
        429: t.Void(),
        500: V2Model.GetsEmployeePayStatementSummaryDataBasedOnTheSpecifiedYearAndCheckDateResponse500,
      },
      detail: {
        tags: ['PayStatements'],
        summary: 'Get employee pay statement summary data for the specified year and check date.',
        description:
          'Get pay statement summary API will return employee pay statement summary data currently available in Web Pay for the specified year and check date.',
        operationId:
          'Gets employee pay statement summary data based on the specified year and check date',
        security: [{ paylocity_auth: ['WebLinkAPI'] }],
      },
    },
  )
  .put('/v2/companies/:companyId/employees/:employeeId/primaryStateTax', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.AddOrUpdatePrimaryStateTaxParams,
    body: 'StateTax',
    response: {
      200: t.Void(),
      400: V2Model.AddOrUpdatePrimaryStateTaxResponse400,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: V2Model.AddOrUpdatePrimaryStateTaxResponse500,
    },
    detail: {
      tags: ['Primary State Tax'],
      summary: 'Add/update primary state tax',
      description:
        'Sends new or updated employee primary state tax information directly to Web Pay.',
      operationId: 'Add or update primary state tax',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .get('/v2/companies/:companyId/employees/:employeeId/sensitivedata', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetSensitiveDataParams,
    response: {
      200: V2Model.GetSensitiveDataResponse200,
      400: V2Model.GetSensitiveDataResponse400,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: V2Model.GetSensitiveDataResponse500,
    },
    detail: {
      tags: ['Sensitive Data'],
      summary: 'Get sensitive data',
      description: 'Gets employee sensitive data information directly from Web Pay.',
      operationId: 'Get sensitive data',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .put('/v2/companies/:companyId/employees/:employeeId/sensitivedata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.AddOrUpdateSensitiveDataParams,
    body: 'SensitiveData',
    response: {
      200: t.Void(),
      400: V2Model.AddOrUpdateSensitiveDataResponse400,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: V2Model.AddOrUpdateSensitiveDataResponse500,
    },
    detail: {
      tags: ['Sensitive Data'],
      summary: 'Add/update sensitive data',
      description: 'Sends new or updated employee sensitive data information directly to Web Pay.',
      operationId: 'Add or update Sensitive Data',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .get('/v2/companies/:companyId/openapi', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetCompanySpecificOpenAPIDocumentationParams,
    headers: V2Model.GetCompanySpecificOpenAPIDocumentationHeaders,
    response: {
      200: t.Void(),
      400: V2Model.GetCompanySpecificOpenAPIDocumentationResponse400,
      403: t.Void(),
      429: t.Void(),
      500: V2Model.GetCompanySpecificOpenAPIDocumentationResponse500,
    },
    detail: {
      tags: ['Company-Specific Schema'],
      summary: 'Get Company-Specific Open API Documentation',
      description:
        "The company-specific Open API endpoint allows the client to GET an Open API document for the Paylocity API that is customized with company-specific resource schemas. These customized resource schemas define certain properties as enumerations of pre-defined values that correspond to the company's setup with Web Pay. The customized schemas also indicate which properties are required by the company within Web Pay.<br  />To learn more about Open API, click [here](https://www.openapis.org/)",
      operationId: 'Get company-specific Open API documentation',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .post('/v2/credentials/secrets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AddClientSecret',
    response: {
      200: V2Model.AddClientSecretResponse200,
      400: V2Model.AddClientSecretResponse400,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: V2Model.AddClientSecretResponse500,
    },
    detail: {
      tags: ['Client Credentials'],
      summary: 'Obtain new client secret.',
      description:
        'Obtain new client secret for Paylocity-issued client id. See Setup section for details.',
      operationId: 'Add Client Secret',
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
    },
  })
  .post(
    '/v2/weblinkstaging/companies/:companyId/employees/newemployees',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.AddNewEmployeeToWebLinkParams,
      body: 'StagedEmployee',
      response: {
        201: V2Model.AddNewEmployeeToWebLinkResponse201,
        400: V2Model.AddNewEmployeeToWebLinkResponse400,
        403: t.Void(),
        429: t.Void(),
        500: V2Model.AddNewEmployeeToWebLinkResponse500,
      },
      detail: {
        tags: ['Employee Staging'],
        summary: 'Add new employee to Web Link',
        description:
          'Add new employee to Web Link will send partially completed or potentially erroneous new hire record to Web Link, where it can be corrected and competed by company administrator or authorized Paylocity Service Bureau employee.',
        operationId: 'Add new employee to Web Link',
        security: [{ paylocity_auth: ['WebLinkAPI'] }],
      },
    },
  )
