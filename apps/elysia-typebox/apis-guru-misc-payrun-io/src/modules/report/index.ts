import { Elysia, t } from 'elysia'
import { ErrorModelSchema, ReportDefinitionSchema } from '../../components/schemas'
import { ReportModel } from './model'

export const report = new Elysia()
  .model({ ErrorModel: ErrorModelSchema, ReportDefinition: ReportDefinitionSchema })
  .get('/Report/ACTPAYINS/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetActivePayInstructionsReportOutputQuery,
    headers: ReportModel.GetActivePayInstructionsReportOutputHeaders,
    response: {
      200: ReportModel.GetActivePayInstructionsReportOutputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the active pay instructions report',
      description:
        'Returns the result of the executed active pay instructions report for the given query parameters',
      operationId: 'GetActivePayInstructionsReportOutput',
    },
  })
  .get('/Report/AOELIABILITY/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetAoeLiabilityReportOuputQuery,
    headers: ReportModel.GetAoeLiabilityReportOuputHeaders,
    response: {
      200: ReportModel.GetAoeLiabilityReportOuputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the AOE liability report',
      description:
        'Returns the result of the executed AOE liability report for the given query parameters',
      operationId: 'GetAoeLiabilityReportOuput',
    },
  })
  .get('/Report/DPSMSG/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetDpsMessageReportOutputQuery,
    headers: ReportModel.GetDpsMessageReportOutputHeaders,
    response: {
      200: ReportModel.GetDpsMessageReportOutputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the DPS message report',
      description:
        'Returns the result of the executed DPS message report for the given query parameters',
      operationId: 'GetDpsMessageReportOutput',
    },
  })
  .get('/Report/EMPSUM/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetEmployerSummaryReportOuputQuery,
    headers: ReportModel.GetEmployerSummaryReportOuputHeaders,
    response: {
      200: ReportModel.GetEmployerSummaryReportOuputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the employer summary report',
      description:
        'Returns the result of the employer summary report for the given query parameters',
      operationId: 'GetEmployerSummaryReportOuput',
    },
  })
  .get('/Report/GRO2NET/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetGrossToNetReportOutputQuery,
    headers: ReportModel.GetGrossToNetReportOutputHeaders,
    response: {
      200: ReportModel.GetGrossToNetReportOutputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the gross to net report',
      description:
        'Returns the result of the executed gross to net report for the given query parameters',
      operationId: 'GetGrossToNetReportOutput',
    },
  })
  .get('/Report/HOLBAL/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetHolidayBalanceReportOutputQuery,
    headers: ReportModel.GetHolidayBalanceReportOutputHeaders,
    response: {
      200: ReportModel.GetHolidayBalanceReportOutputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the holiday balance report',
      description:
        'Returns the result of the executed holiday balance report for the given query parameters',
      operationId: 'GetHolidayBalanceReportOutput',
    },
  })
  .get('/Report/JOURNAL/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetJournalReportOuputQuery,
    headers: ReportModel.GetJournalReportOuputHeaders,
    response: {
      200: ReportModel.GetJournalReportOuputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the journal report',
      description: 'Returns the result of the journal report for the given query parameters',
      operationId: 'GetJournalReportOuput',
    },
  })
  .get('/Report/LASTPAYDATE/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetLastPayDateReportOuputQuery,
    headers: ReportModel.GetLastPayDateReportOuputHeaders,
    response: {
      200: ReportModel.GetLastPayDateReportOuputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the last pay date report',
      description:
        'Returns the result of the executed last pay date report for the given query parameters',
      operationId: 'GetLastPayDateReportOuput',
    },
  })
  .get('/Report/NETPAY/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetNetPayReportOutputQuery,
    headers: ReportModel.GetNetPayReportOutputHeaders,
    response: {
      200: ReportModel.GetNetPayReportOutputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the net pay report',
      description:
        'Returns the result of the executed net pay report for the given query parameters',
      operationId: 'GetNetPayReportOutput',
    },
  })
  .get('/Report/NEXTPERIOD/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetNextPayPeriodDatesReportOutputQuery,
    headers: ReportModel.GetNextPayPeriodDatesReportOutputHeaders,
    response: {
      200: ReportModel.GetNextPayPeriodDatesReportOutputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the next pay period report',
      description:
        'Returns the result of the executed next pay period report for the given query parameters',
      operationId: 'GetNextPayPeriodDatesReportOutput',
    },
  })
  .get('/Report/P11SUM/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetP11SummaryReportOutputQuery,
    headers: ReportModel.GetP11SummaryReportOutputHeaders,
    response: {
      200: ReportModel.GetP11SummaryReportOutputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the P11 summary report',
      description:
        'Returns the result of the executed P11 summary report for the given query parameters',
      operationId: 'GetP11SummaryReportOutput',
    },
  })
  .get('/Report/P32/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetP32NetReportOutputQuery,
    headers: ReportModel.GetP32NetReportOutputHeaders,
    response: {
      200: ReportModel.GetP32NetReportOutputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the P32 report',
      description: 'Returns the result of the executed P32 report for the given query parameters',
      operationId: 'GetP32NetReportOutput',
    },
  })
  .get('/Report/P32SUM/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetP32SummaryNetReportOutputQuery,
    headers: ReportModel.GetP32SummaryNetReportOutputHeaders,
    response: {
      200: ReportModel.GetP32SummaryNetReportOutputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the P32 summary report',
      description:
        'Returns the result of the executed P32 summary report for the given query parameters',
      operationId: 'GetP32SummaryNetReportOutput',
    },
  })
  .get('/Report/P45/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetP45ReportOutputQuery,
    headers: ReportModel.GetP45ReportOutputHeaders,
    response: {
      200: ReportModel.GetP45ReportOutputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the P45 report',
      description: 'Returns the result of the executed P45 report for the given query parameters',
      operationId: 'GetP45ReportOutput',
    },
  })
  .get('/Report/P60/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetP60ReportOutputQuery,
    headers: ReportModel.GetP60ReportOutputHeaders,
    response: {
      200: ReportModel.GetP60ReportOutputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the P60 report',
      description: 'Returns the result of the executed P60 report for the given query parameters',
      operationId: 'GetP60ReportOutput',
    },
  })
  .get('/Report/PAPDIS/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetPapdisReportOuputQuery,
    headers: ReportModel.GetPapdisReportOuputHeaders,
    response: {
      200: ReportModel.GetPapdisReportOuputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the PAPDIS report',
      description:
        'Returns the result of the executed PAPDIS report. PAPDIS is a free and open data interface standard designed to allow payroll and middleware software developers to create a file that can be used by pension providers to exchange data. http://www.papdis.org/',
      operationId: 'GetPapdisReportOuput',
    },
  })
  .get('/Report/PASS/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetPassReportOuputQuery,
    headers: ReportModel.GetPassReportOuputHeaders,
    response: {
      200: ReportModel.GetPassReportOuputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the PASS report',
      description:
        'Returns the result of the executed PASS report. PASS stands for Payroll and Systemsync. PASS 1.1 is an extension of the PAPDIS V1.1 schema. https://pensionsynckb.systemsyncsolutions.com/display/PKB/PASS+1.1',
      operationId: 'GetPassReportOuput',
    },
  })
  .get('/Report/PAYDASHBOARD/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetPayDashboardPayslipReportOuputQuery,
    headers: ReportModel.GetPayDashboardPayslipReportOuputHeaders,
    response: {
      200: ReportModel.GetPayDashboardPayslipReportOuputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the Pay Dashboard payslips report',
      description:
        'Returns the result of the executed Pay Dashboard payslip report for the given query parameters. See https://api.paydashboard.com for details. For compatability should be returned as JSON with TransformDefinitionKey=Json-Clean.',
      operationId: 'GetPayDashboardPayslipReportOuput',
    },
  })
  .get('/Report/PAYSLIP3/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetPayslip3ReportOutputQuery,
    headers: ReportModel.GetPayslip3ReportOutputHeaders,
    response: {
      200: ReportModel.GetPayslip3ReportOutputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the verbose payslip report',
      description:
        'Returns the result of the executed verbose payslip report for the given query parameters',
      operationId: 'GetPayslip3ReportOutput',
    },
  })
  .get('/Report/PENLIABILITY/run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportModel.GetPensionLiabilityReportOutputQuery,
    headers: ReportModel.GetPensionLiabilityReportOutputHeaders,
    response: {
      200: ReportModel.GetPensionLiabilityReportOutputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the pension liability report',
      description:
        'Returns the result of the executed pension liability report for the given query parameters',
      operationId: 'GetPensionLiabilityReportOutput',
    },
  })
  .get('/Report/:ReportDefinitionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReportModel.GetReportDefinitionFromApplicationParams,
    headers: ReportModel.GetReportDefinitionFromApplicationHeaders,
    response: {
      200: 'ReportDefinition',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Get the report definition',
      description: 'Returns the specified report definition from the authroised application',
      operationId: 'GetReportDefinitionFromApplication',
    },
  })
  .put('/Report/:ReportDefinitionId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ReportModel.PutReportDefinitionParams,
    headers: ReportModel.PutReportDefinitionHeaders,
    body: 'ReportDefinition',
    response: {
      200: 'ReportDefinition',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Updates a report definition',
      description: 'Updates the existing specified report definition object',
      operationId: 'PutReportDefinition',
    },
  })
  .delete('/Report/:ReportDefinitionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReportModel.DeleteReportDefinitionParams,
    headers: ReportModel.DeleteReportDefinitionHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Deletes a report definition',
      description: 'Delete the specified report definition',
      operationId: 'DeleteReportDefinition',
    },
  })
  .get('/Report/:ReportDefinitionId/run', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReportModel.GetReportOutputParams,
    headers: ReportModel.GetReportOutputHeaders,
    response: {
      200: ReportModel.GetReportOutputResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Runs the specified report definition',
      description: 'Returns the result of the executed report definition',
      operationId: 'GetReportOutput',
    },
  })
