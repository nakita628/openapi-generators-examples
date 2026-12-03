import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ReportDefinitionSchema } from '../components'

export const reportHandler = new Hono()
  .get(
    '/Report/ACTPAYINS/run',
    tbValidator(
      'query',
      Type.Object({
        EmployerKey: Type.String(),
        EmployeeKey: Type.String(),
        ActiveOn: Type.Optional(Type.String({ format: 'date' })),
        FromDate: Type.String({ format: 'date' }),
        ToDate: Type.Optional(Type.String({ format: 'date' })),
        Type: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/AOELIABILITY/run',
    tbValidator(
      'query',
      Type.Object({
        EmployerKey: Type.String(),
        PayScheduleKey: Type.String(),
        TaxYear: Type.String(),
        TaxPeriod: Type.Optional(Type.String()),
        TransformDefinitionKey: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/DPSMSG/run',
    tbValidator(
      'query',
      Type.Object({
        EmployerKey: Type.String(),
        FromDate: Type.String({ format: 'date' }),
        ToDate: Type.Optional(Type.String({ format: 'date' })),
        MessageTypes: Type.Optional(Type.String()),
        MessageStatuses: Type.Optional(Type.String()),
        StartIndex: Type.Optional(Type.String()),
        MaxIndex: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/EMPSUM/run',
    tbValidator(
      'query',
      Type.Object({ EmployerKey: Type.String(), ContextDate: Type.String({ format: 'date' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/GRO2NET/run',
    tbValidator(
      'query',
      Type.Object({
        EmployerKey: Type.String(),
        PayScheduleKey: Type.String(),
        TaxYear: Type.String(),
        TaxPeriod: Type.Optional(Type.String()),
        StartIndex: Type.Optional(Type.String()),
        MaxIndex: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/HOLBAL/run',
    tbValidator(
      'query',
      Type.Object({
        EmployerKey: Type.String(),
        HolidayYearEnd: Type.String({ format: 'date' }),
        EmployeeCodes: Type.Optional(Type.String()),
        StartIndex: Type.Optional(Type.String()),
        MaxIndex: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/JOURNAL/run',
    tbValidator(
      'query',
      Type.Object({
        EmployerKey: Type.String(),
        PayFrequency: Type.String(),
        TaxYear: Type.String(),
        TaxPeriod: Type.Optional(Type.String()),
        LedgerTarget: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/LASTPAYDATE/run',
    tbValidator('query', Type.Object({ EmployerKey: Type.String(), EmployeeKey: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/NETPAY/run',
    tbValidator(
      'query',
      Type.Object({
        EmployerKey: Type.String(),
        PayScheduleKey: Type.String(),
        TaxYear: Type.String(),
        TaxPeriod: Type.Optional(Type.String()),
        StartIndex: Type.Optional(Type.String()),
        MaxIndex: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/NEXTPERIOD/run',
    tbValidator(
      'query',
      Type.Object({ EmployerKey: Type.String(), PayScheduleKey: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P11SUM/run',
    tbValidator(
      'query',
      Type.Object({
        EmployerKey: Type.String(),
        PayScheduleKey: Type.String(),
        TaxYear: Type.String(),
        StartIndex: Type.Optional(Type.String()),
        MaxIndex: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P32/run',
    tbValidator('query', Type.Object({ EmployerKey: Type.String(), TaxYear: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P32SUM/run',
    tbValidator('query', Type.Object({ EmployerKey: Type.String(), TaxYear: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P45/run',
    tbValidator(
      'query',
      Type.Object({
        EmployerKey: Type.String(),
        EmployeeKey: Type.String(),
        TransformDefinitionKey: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P60/run',
    tbValidator(
      'query',
      Type.Object({
        EmployerKey: Type.String(),
        TaxYear: Type.String(),
        EmployeeCodes: Type.Optional(Type.String()),
        TransformDefinitionKey: Type.Optional(Type.String()),
        StartIndex: Type.Optional(Type.String()),
        MaxIndex: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PAPDIS/run',
    tbValidator(
      'query',
      Type.Object({
        EmployerKey: Type.String(),
        PayScheduleKey: Type.String(),
        TaxYear: Type.String(),
        PaymentDate: Type.Optional(Type.String({ format: 'date' })),
        PensionKey: Type.String(),
        MessageFunctionCode: Type.String(),
        TransformDefinitionKey: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PASS/run',
    tbValidator(
      'query',
      Type.Object({
        EmployerKey: Type.String(),
        PayScheduleKey: Type.String(),
        TaxYear: Type.String(),
        PaymentDate: Type.Optional(Type.String({ format: 'date' })),
        PensionKey: Type.String(),
        MessageFunctionCode: Type.String(),
        IntermediaryId: Type.String(),
        DocumentId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PAYDASHBOARD/run',
    tbValidator(
      'query',
      Type.Object({
        EmployerKey: Type.String(),
        PayScheduleKey: Type.String(),
        TaxYear: Type.String(),
        EmployeeCodes: Type.Optional(Type.String()),
        TransformDefinitionKey: Type.Optional(Type.String()),
        StartIndex: Type.Optional(Type.String()),
        MaxIndex: Type.Optional(Type.String()),
        PaymentDate: Type.Optional(Type.String({ format: 'date' })),
        PublicationDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PAYSLIP3/run',
    tbValidator(
      'query',
      Type.Object({
        EmployerKey: Type.String(),
        PayScheduleKey: Type.String(),
        TaxYear: Type.String(),
        EmployeeCodes: Type.Optional(Type.String()),
        TransformDefinitionKey: Type.Optional(Type.String()),
        StartIndex: Type.Optional(Type.String()),
        MaxIndex: Type.Optional(Type.String()),
        PaymentDate: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PENLIABILITY/run',
    tbValidator(
      'query',
      Type.Object({
        EmployerKey: Type.String(),
        TaxYear: Type.String(),
        PensionKey: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/:ReportDefinitionId',
    tbValidator('param', Type.Object({ ReportDefinitionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Report/:ReportDefinitionId',
    tbValidator('param', Type.Object({ ReportDefinitionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', ReportDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Report/:ReportDefinitionId',
    tbValidator('param', Type.Object({ ReportDefinitionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/:ReportDefinitionId/run',
    tbValidator('param', Type.Object({ ReportDefinitionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
