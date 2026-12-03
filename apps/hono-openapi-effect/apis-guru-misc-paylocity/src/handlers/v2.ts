import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/companies/:companyId/codes/:codeResource',
    describeRoute({
      description: 'Get All Company Codes for the selected company and resource',
      operationId: 'Get All Company Codes and Descriptions by Resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CompanyCodesSchema))),
            },
          },
          description: 'Successfully retrieved',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Invalid Code Resource',
        },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Get All Company Codes',
      tags: ['Company Codes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, codeResource: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/customfields/:category',
    describeRoute({
      description: 'Get All Custom Fields for the selected company',
      operationId: 'Get All Custom Fields by category',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CustomFieldDefinitionSchema)),
              ),
            },
          },
          description: 'Successfully retrieved',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Invalid Category',
        },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Get All Custom Fields',
      tags: ['Custom Fields'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, category: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/companies/:companyId/employees',
    describeRoute({
      description:
        'New Employee API sends new employee data directly to Web Pay. Companies who use the New Hire Template in Web Pay may require additional fields when hiring employees. New Employee API Requests will honor these required fields.',
      operationId: 'Add employee',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmployeeIdResponseSchema)),
            },
          },
          description: 'Successfully added',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Add new employee',
      tags: ['Employee'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(EmployeeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/',
    describeRoute({
      description:
        'Get All Employees API will return employee data currently available in Web Pay.',
      operationId: 'Get all employees',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EmployeeInfoSchema))),
            },
          },
          description: 'Successfully Retrieved',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'The company does not exist',
        },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Get all employees',
      tags: ['Employee'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(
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
          pagenumber: Schema.optionalKey(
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
          includetotalcount: Schema.optionalKey(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId',
    describeRoute({
      description: 'Get Employee API will return employee data currently available in Web Pay.',
      operationId: 'Get employee',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmployeeSchema)) },
          },
          description: 'Successfully Retrieved',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'The employee does not exist',
        },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Get employee',
      tags: ['Employee'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/companies/:companyId/employees/:employeeId',
    describeRoute({
      description: 'Update Employee API will update existing employee data in WebPay.',
      operationId: 'Update employee',
      responses: {
        '200': { description: 'Successfully Updated' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Update employee',
      tags: ['Employee'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EmployeeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/additionalRates',
    describeRoute({
      description:
        'Sends new or updated employee additional rates information directly to Web Pay.',
      operationId: 'Add or update additional rates',
      responses: {
        '200': { description: 'Successfully added or updated' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Add/update additional rates',
      tags: ['Additional Rates'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AdditionalRateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/benefitSetup',
    describeRoute({
      description: 'Sends new or updated employee benefit setup information directly to Web Pay.',
      operationId: 'Update or add employee benefit setup',
      responses: {
        '200': { description: 'Successfully added or updated' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: "Add/update employee's benefit setup",
      tags: ['Employee Benefit Setup'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BenefitSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/directDeposit',
    describeRoute({
      description:
        'Get All Direct Deposit returns main direct deposit and all additional direct depositsfor the selected employee.',
      operationId: 'Get All Direct Deposit',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DirectDepositSchema))),
            },
          },
          description: 'Successfully Retrieved',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'The employee, or direct deposit does not exist',
        },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Get All Direct Deposit',
      tags: ['Direct Deposit'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/earnings',
    describeRoute({
      description: 'Get All Earnings returns all earnings for the selected employee.',
      operationId: 'Get All Earnings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EarningSchema))),
            },
          },
          description: 'Successfully retrieved',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'The employee does not exist' },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Get All Earnings',
      tags: ['Earnings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/earnings',
    describeRoute({
      description:
        'Add/Update Earning API sends new or updated employee earnings information directly to Web Pay.',
      operationId: 'Add or update an employee earning',
      responses: {
        '200': { description: 'Successfully added or updated' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Add/Update Earning',
      tags: ['Earnings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EarningSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode',
    describeRoute({
      description:
        'Get Earnings returns all earnings with the provided earning code for the selected employee.',
      operationId: 'Get Earnings by Earning Code',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EarningSchema))),
            },
          },
          description: 'Successfully retrieved',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'The employee does not exist' },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Get Earnings by Earning Code',
      tags: ['Earnings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          earningCode: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode/:startDate',
    describeRoute({
      description:
        'Get Earnings returns the single earning with the provided earning code and start date for the selected employee.',
      operationId: 'Get Earning by Earning Code and Start Date',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EarningSchema)) },
          },
          description: 'Successfully retrieved',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description:
            'The employee does not exist, or the specified earningCode-startDate combination does not exist',
        },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Get Earning by Earning Code and Start Date',
      tags: ['Earnings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          earningCode: Schema.String,
          startDate: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode/:startDate',
    describeRoute({
      description: 'Delete Earning by Earning Code and Start Date',
      operationId: 'Delete Earning by Earning Code and Start Date',
      responses: {
        '204': { description: 'Successfully deleted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description:
            'The employee does not exist, or the specified earningCode-startDate combination does not exist',
        },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Delete Earning by Earning Code and Start Date',
      tags: ['Earnings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          earningCode: Schema.String,
          startDate: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/emergencyContacts',
    describeRoute({
      description: 'Sends new or updated employee emergency contacts directly to Web Pay.',
      operationId: 'Add or update emergency contacts',
      responses: {
        '200': { description: 'Successfully added or updated' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Add/update emergency contacts',
      tags: ['Emergency Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EmergencyContactSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes',
    describeRoute({
      description: 'Returns all local taxes for the selected employee.',
      operationId: 'Get all local taxes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LocalTaxSchema))),
            },
          },
          description: 'Successfully retrieved',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'The employee does not exist' },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Get all local taxes',
      tags: ['Local Taxes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes',
    describeRoute({
      description: 'Sends new employee local tax information directly to Web Pay.',
      operationId: 'Add local tax',
      responses: {
        '201': { description: 'Successfully added' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Add new local tax',
      tags: ['Local Taxes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LocalTaxSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes/:taxCode',
    describeRoute({
      description: 'Returns all local taxes with the provided tax code for the selected employee.',
      operationId: 'Get local tax by tax code',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LocalTaxSchema))),
            },
          },
          description: 'Successfully retrieved',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'The employee does not exist, or the specified tax code does not exist',
        },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Get local taxes by tax code',
      tags: ['Local Taxes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          taxCode: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes/:taxCode',
    describeRoute({
      description: 'Delete local tax by tax code',
      operationId: 'Delete local tax by tax code',
      responses: {
        '204': { description: 'Successfully deleted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'The employee does not exist, or the specified tax code does not exist',
        },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Delete local tax by tax code',
      tags: ['Local Taxes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          taxCode: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/nonprimaryStateTax',
    describeRoute({
      description:
        'Sends new or updated employee non-primary state tax information directly to Web Pay.',
      operationId: 'Add or update non-primary state tax',
      responses: {
        '200': { description: 'Successfully added or updated' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Add/update non-primary state tax',
      tags: ['Non-Primary State Tax'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(NonPrimaryStateTaxSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/details/:year',
    describeRoute({
      description:
        'Get pay statement details API will return employee pay statement details data currently available in Web Pay for the specified year.',
      operationId: 'Gets employee pay statement detail data based on the specified year',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PayStatementDetailsSchema))),
            },
          },
          description: 'Successfully Retrieved',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'The employee, specified year, or check date does not exist',
        },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Get employee pay statement details data for the specified year.',
      tags: ['PayStatements'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String, year: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(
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
          pagenumber: Schema.optionalKey(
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
          includetotalcount: Schema.optionalKey(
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
          codegroup: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/details/:year/:checkDate',
    describeRoute({
      description:
        'Get pay statement details API will return employee pay statement detail data currently available in Web Pay for the specified year and check date.',
      operationId:
        'Gets employee pay statement detail data based on the specified year and check date',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PayStatementDetailsSchema))),
            },
          },
          description: 'Successfully Retrieved',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'The employee, specified year, or check date does not exist',
        },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Get employee pay statement details data for the specified year and check date.',
      tags: ['PayStatements'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          year: Schema.String,
          checkDate: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(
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
          pagenumber: Schema.optionalKey(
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
          includetotalcount: Schema.optionalKey(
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
          codegroup: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/summary/:year',
    describeRoute({
      description:
        'Get pay statement summary API will return employee pay statement summary data currently available in Web Pay for the specified year.',
      operationId: 'Gets employee pay statement summary data based on the specified year',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PayStatementSummarySchema))),
            },
          },
          description: 'Successfully Retrieved',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'The employee, specified year, or check date does not exist',
        },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Get employee pay statement summary data for the specified year.',
      tags: ['PayStatements'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String, year: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(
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
          pagenumber: Schema.optionalKey(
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
          includetotalcount: Schema.optionalKey(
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
          codegroup: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/summary/:year/:checkDate',
    describeRoute({
      description:
        'Get pay statement summary API will return employee pay statement summary data currently available in Web Pay for the specified year and check date.',
      operationId:
        'Gets employee pay statement summary data based on the specified year and check date',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PayStatementSummarySchema))),
            },
          },
          description: 'Successfully Retrieved',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'The employee, specified year, or check date does not exist',
        },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Get employee pay statement summary data for the specified year and check date.',
      tags: ['PayStatements'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          employeeId: Schema.String,
          year: Schema.String,
          checkDate: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(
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
          pagenumber: Schema.optionalKey(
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
          includetotalcount: Schema.optionalKey(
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
          codegroup: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/primaryStateTax',
    describeRoute({
      description:
        'Sends new or updated employee primary state tax information directly to Web Pay.',
      operationId: 'Add or update primary state tax',
      responses: {
        '200': { description: 'Successfully added or updated' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Add/update primary state tax',
      tags: ['Primary State Tax'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StateTaxSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/sensitivedata',
    describeRoute({
      description: 'Gets employee sensitive data information directly from Web Pay.',
      operationId: 'Get sensitive data',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SensitiveDataSchema))),
            },
          },
          description: 'Successfully Retrieved',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Get sensitive data',
      tags: ['Sensitive Data'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/sensitivedata',
    describeRoute({
      description: 'Sends new or updated employee sensitive data information directly to Web Pay.',
      operationId: 'Add or update Sensitive Data',
      responses: {
        '200': { description: 'Successfully added or updated' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Add/update sensitive data',
      tags: ['Sensitive Data'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SensitiveDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/openapi',
    describeRoute({
      description:
        "The company-specific Open API endpoint allows the client to GET an Open API document for the Paylocity API that is customized with company-specific resource schemas. These customized resource schemas define certain properties as enumerations of pre-defined values that correspond to the company's setup with Web Pay. The customized schemas also indicate which properties are required by the company within Web Pay.<br  />To learn more about Open API, click [here](https://www.openapis.org/)",
      operationId: 'Get company-specific Open API documentation',
      responses: {
        '200': { description: 'Successfully retrieved' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Get Company-Specific Open API Documentation',
      tags: ['Company-Specific Schema'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/credentials/secrets',
    describeRoute({
      description:
        'Obtain new client secret for Paylocity-issued client id. See Setup section for details.',
      operationId: 'Add Client Secret',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ClientCredentialsResponseSchema)),
              ),
            },
          },
          description: 'Successfully added',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Obtain new client secret.',
      tags: ['Client Credentials'],
    }),
    validator('json', Schema.toStandardSchemaV1(AddClientSecretSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/weblinkstaging/companies/:companyId/employees/newemployees',
    describeRoute({
      description:
        'Add new employee to Web Link will send partially completed or potentially erroneous new hire record to Web Link, where it can be corrected and competed by company administrator or authorized Paylocity Service Bureau employee.',
      operationId: 'Add new employee to Web Link',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TrackingNumberResponseSchema)),
              ),
            },
          },
          description: 'Successfully Added',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Bad Request',
        },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too Many Requests' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ paylocity_auth: ['WebLinkAPI'] }],
      summary: 'Add new employee to Web Link',
      tags: ['Employee Staging'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(StagedEmployeeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
