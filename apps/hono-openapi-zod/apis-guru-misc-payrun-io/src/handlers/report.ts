import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorModelSchema, ReportDefinitionSchema } from '../components'

export const reportHandler = new Hono()
  .get(
    '/Report/ACTPAYINS/run',
    describeRoute({
      description:
        'Returns the result of the executed active pay instructions report for the given query parameters',
      operationId: 'GetActivePayInstructionsReportOutput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the active pay instructions report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the active pay instructions report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        EmployerKey: z.string(),
        EmployeeKey: z.string(),
        ActiveOn: z.iso.date().exactOptional(),
        FromDate: z.iso.date(),
        ToDate: z.iso.date().exactOptional(),
        Type: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/AOELIABILITY/run',
    describeRoute({
      description:
        'Returns the result of the executed AOE liability report for the given query parameters',
      operationId: 'GetAoeLiabilityReportOuput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the AOE liability report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the AOE liability report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        TaxPeriod: z.string().exactOptional(),
        TransformDefinitionKey: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/DPSMSG/run',
    describeRoute({
      description:
        'Returns the result of the executed DPS message report for the given query parameters',
      operationId: 'GetDpsMessageReportOutput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the DPS message report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the DPS message report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        EmployerKey: z.string(),
        FromDate: z.iso.date(),
        ToDate: z.iso.date().exactOptional(),
        MessageTypes: z.string().exactOptional(),
        MessageStatuses: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/EMPSUM/run',
    describeRoute({
      description:
        'Returns the result of the employer summary report for the given query parameters',
      operationId: 'GetEmployerSummaryReportOuput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the employer summary report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the employer summary report',
      tags: ['Reports'],
    }),
    validator('query', z.object({ EmployerKey: z.string(), ContextDate: z.iso.date() })),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/GRO2NET/run',
    describeRoute({
      description:
        'Returns the result of the executed gross to net report for the given query parameters',
      operationId: 'GetGrossToNetReportOutput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the gross to net report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the gross to net report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        TaxPeriod: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/HOLBAL/run',
    describeRoute({
      description:
        'Returns the result of the executed holiday balance report for the given query parameters',
      operationId: 'GetHolidayBalanceReportOutput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the holiday balance report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the holiday balance report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        EmployerKey: z.string(),
        HolidayYearEnd: z.iso.date(),
        EmployeeCodes: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/JOURNAL/run',
    describeRoute({
      description: 'Returns the result of the journal report for the given query parameters',
      operationId: 'GetJournalReportOuput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the journal report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the journal report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        EmployerKey: z.string(),
        PayFrequency: z.string(),
        TaxYear: z.string(),
        TaxPeriod: z.string().exactOptional(),
        LedgerTarget: z.string(),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/LASTPAYDATE/run',
    describeRoute({
      description:
        'Returns the result of the executed last pay date report for the given query parameters',
      operationId: 'GetLastPayDateReportOuput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the last pay date report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the last pay date report',
      tags: ['Reports'],
    }),
    validator('query', z.object({ EmployerKey: z.string(), EmployeeKey: z.string() })),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/NETPAY/run',
    describeRoute({
      description:
        'Returns the result of the executed net pay report for the given query parameters',
      operationId: 'GetNetPayReportOutput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the net pay report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the net pay report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        TaxPeriod: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/NEXTPERIOD/run',
    describeRoute({
      description:
        'Returns the result of the executed next pay period report for the given query parameters',
      operationId: 'GetNextPayPeriodDatesReportOutput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the next pay period report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the next pay period report',
      tags: ['Reports'],
    }),
    validator('query', z.object({ EmployerKey: z.string(), PayScheduleKey: z.string() })),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P11SUM/run',
    describeRoute({
      description:
        'Returns the result of the executed P11 summary report for the given query parameters',
      operationId: 'GetP11SummaryReportOutput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the P11 report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the P11 summary report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P32/run',
    describeRoute({
      description: 'Returns the result of the executed P32 report for the given query parameters',
      operationId: 'GetP32NetReportOutput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the P32 report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the P32 report',
      tags: ['Reports'],
    }),
    validator('query', z.object({ EmployerKey: z.string(), TaxYear: z.string() })),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P32SUM/run',
    describeRoute({
      description:
        'Returns the result of the executed P32 summary report for the given query parameters',
      operationId: 'GetP32SummaryNetReportOutput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the P32 summary report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the P32 summary report',
      tags: ['Reports'],
    }),
    validator('query', z.object({ EmployerKey: z.string(), TaxYear: z.string() })),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P45/run',
    describeRoute({
      description: 'Returns the result of the executed P45 report for the given query parameters',
      operationId: 'GetP45ReportOutput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the P45 report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the P45 report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        EmployerKey: z.string(),
        EmployeeKey: z.string(),
        TransformDefinitionKey: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P60/run',
    describeRoute({
      description: 'Returns the result of the executed P60 report for the given query parameters',
      operationId: 'GetP60ReportOutput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the P60 report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the P60 report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        EmployerKey: z.string(),
        TaxYear: z.string(),
        EmployeeCodes: z.string().exactOptional(),
        TransformDefinitionKey: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PAPDIS/run',
    describeRoute({
      description:
        'Returns the result of the executed PAPDIS report. PAPDIS is a free and open data interface standard designed to allow payroll and middleware software developers to create a file that can be used by pension providers to exchange data. http://www.papdis.org/',
      operationId: 'GetPapdisReportOuput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the PAPDIS report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the PAPDIS report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        PaymentDate: z.iso.date().exactOptional(),
        PensionKey: z.string(),
        MessageFunctionCode: z.string(),
        TransformDefinitionKey: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PASS/run',
    describeRoute({
      description:
        'Returns the result of the executed PASS report. PASS stands for Payroll and Systemsync. PASS 1.1 is an extension of the PAPDIS V1.1 schema. https://pensionsynckb.systemsyncsolutions.com/display/PKB/PASS+1.1',
      operationId: 'GetPassReportOuput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the PASS report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the PASS report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        PaymentDate: z.iso.date().exactOptional(),
        PensionKey: z.string(),
        MessageFunctionCode: z.string(),
        IntermediaryId: z.string(),
        DocumentId: z.string(),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PAYDASHBOARD/run',
    describeRoute({
      description:
        'Returns the result of the executed Pay Dashboard payslip report for the given query parameters. See https://api.paydashboard.com for details. For compatability should be returned as JSON with TransformDefinitionKey=Json-Clean.',
      operationId: 'GetPayDashboardPayslipReportOuput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the Pay Dashboard payslip report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the Pay Dashboard payslips report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        EmployeeCodes: z.string().exactOptional(),
        TransformDefinitionKey: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
        PaymentDate: z.iso.date().exactOptional(),
        PublicationDate: z.iso.date(),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PAYSLIP3/run',
    describeRoute({
      description:
        'Returns the result of the executed verbose payslip report for the given query parameters',
      operationId: 'GetPayslip3ReportOutput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the verbose payslip report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the verbose payslip report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        EmployeeCodes: z.string().exactOptional(),
        TransformDefinitionKey: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
        PaymentDate: z.iso.date().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PENLIABILITY/run',
    describeRoute({
      description:
        'Returns the result of the executed pension liability report for the given query parameters',
      operationId: 'GetPensionLiabilityReportOutput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the pension liability report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the pension liability report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({ EmployerKey: z.string(), TaxYear: z.string(), PensionKey: z.string() }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/:ReportDefinitionId',
    describeRoute({
      description: 'Returns the specified report definition from the authroised application',
      operationId: 'GetReportDefinitionFromApplication',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReportDefinitionSchema) } },
          description: 'The report definition object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get the report definition',
      tags: ['Reports'],
    }),
    validator('param', z.object({ ReportDefinitionId: z.string() })),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Report/:ReportDefinitionId',
    describeRoute({
      description: 'Updates the existing specified report definition object',
      operationId: 'PutReportDefinition',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReportDefinitionSchema) } },
          description: 'The report definition object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Updates a report definition',
      tags: ['Reports'],
    }),
    validator('param', z.object({ ReportDefinitionId: z.string() })),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    validator('json', ReportDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Report/:ReportDefinitionId',
    describeRoute({
      description: 'Delete the specified report definition',
      operationId: 'DeleteReportDefinition',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Deletes a report definition',
      tags: ['Reports'],
    }),
    validator('param', z.object({ ReportDefinitionId: z.string() })),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/:ReportDefinitionId/run',
    describeRoute({
      description: 'Returns the result of the executed report definition',
      operationId: 'GetReportOutput',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'The result of the report execution',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Runs the specified report definition',
      tags: ['Reports'],
    }),
    validator('param', z.object({ ReportDefinitionId: z.string() })),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
