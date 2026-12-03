import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ReportDefinitionSchema } from '../components'

export const reportHandler = new Hono()
  .get(
    '/Report/ACTPAYINS/run',
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        TaxPeriod: z.string().exactOptional(),
        TransformDefinitionKey: z.string().exactOptional(),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', z.object({ EmployerKey: z.string(), ContextDate: z.iso.date() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      z.object({
        EmployerKey: z.string(),
        HolidayYearEnd: z.iso.date(),
        EmployeeCodes: z.string().exactOptional(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    ),
    sValidator(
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
    sValidator(
      'query',
      z.object({
        EmployerKey: z.string(),
        PayFrequency: z.string(),
        TaxYear: z.string(),
        TaxPeriod: z.string().exactOptional(),
        LedgerTarget: z.string(),
      }),
    ),
    sValidator(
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
    sValidator('query', z.object({ EmployerKey: z.string(), EmployeeKey: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', z.object({ EmployerKey: z.string(), PayScheduleKey: z.string() })),
    sValidator(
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
    sValidator(
      'query',
      z.object({
        EmployerKey: z.string(),
        PayScheduleKey: z.string(),
        TaxYear: z.string(),
        StartIndex: z.string().exactOptional(),
        MaxIndex: z.string().exactOptional(),
      }),
    ),
    sValidator(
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
    sValidator('query', z.object({ EmployerKey: z.string(), TaxYear: z.string() })),
    sValidator(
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
    sValidator('query', z.object({ EmployerKey: z.string(), TaxYear: z.string() })),
    sValidator(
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
    sValidator(
      'query',
      z.object({
        EmployerKey: z.string(),
        EmployeeKey: z.string(),
        TransformDefinitionKey: z.string().exactOptional(),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      z.object({ EmployerKey: z.string(), TaxYear: z.string(), PensionKey: z.string() }),
    ),
    sValidator(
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
    sValidator('param', z.object({ ReportDefinitionId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ ReportDefinitionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', ReportDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Report/:ReportDefinitionId',
    sValidator('param', z.object({ ReportDefinitionId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ ReportDefinitionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
