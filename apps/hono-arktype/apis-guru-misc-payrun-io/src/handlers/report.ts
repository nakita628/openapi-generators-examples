import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ReportDefinitionSchema } from '../components'

export const reportHandler = new Hono()
  .get(
    '/Report/ACTPAYINS/run',
    sValidator(
      'query',
      type({
        EmployerKey: 'string',
        EmployeeKey: 'string',
        'ActiveOn?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        FromDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ToDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'Type?': 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/AOELIABILITY/run',
    sValidator(
      'query',
      type({
        EmployerKey: 'string',
        PayScheduleKey: 'string',
        TaxYear: 'string',
        'TaxPeriod?': 'string',
        'TransformDefinitionKey?': 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/DPSMSG/run',
    sValidator(
      'query',
      type({
        EmployerKey: 'string',
        FromDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ToDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'MessageTypes?': 'string',
        'MessageStatuses?': 'string',
        'StartIndex?': 'string',
        'MaxIndex?': 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/EMPSUM/run',
    sValidator(
      'query',
      type({
        EmployerKey: 'string',
        ContextDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/GRO2NET/run',
    sValidator(
      'query',
      type({
        EmployerKey: 'string',
        PayScheduleKey: 'string',
        TaxYear: 'string',
        'TaxPeriod?': 'string',
        'StartIndex?': 'string',
        'MaxIndex?': 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/HOLBAL/run',
    sValidator(
      'query',
      type({
        EmployerKey: 'string',
        HolidayYearEnd: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'EmployeeCodes?': 'string',
        'StartIndex?': 'string',
        'MaxIndex?': 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/JOURNAL/run',
    sValidator(
      'query',
      type({
        EmployerKey: 'string',
        PayFrequency: 'string',
        TaxYear: 'string',
        'TaxPeriod?': 'string',
        LedgerTarget: 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/LASTPAYDATE/run',
    sValidator('query', type({ EmployerKey: 'string', EmployeeKey: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/NETPAY/run',
    sValidator(
      'query',
      type({
        EmployerKey: 'string',
        PayScheduleKey: 'string',
        TaxYear: 'string',
        'TaxPeriod?': 'string',
        'StartIndex?': 'string',
        'MaxIndex?': 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/NEXTPERIOD/run',
    sValidator('query', type({ EmployerKey: 'string', PayScheduleKey: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P11SUM/run',
    sValidator(
      'query',
      type({
        EmployerKey: 'string',
        PayScheduleKey: 'string',
        TaxYear: 'string',
        'StartIndex?': 'string',
        'MaxIndex?': 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P32/run',
    sValidator('query', type({ EmployerKey: 'string', TaxYear: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P32SUM/run',
    sValidator('query', type({ EmployerKey: 'string', TaxYear: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P45/run',
    sValidator(
      'query',
      type({ EmployerKey: 'string', EmployeeKey: 'string', 'TransformDefinitionKey?': 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P60/run',
    sValidator(
      'query',
      type({
        EmployerKey: 'string',
        TaxYear: 'string',
        'EmployeeCodes?': 'string',
        'TransformDefinitionKey?': 'string',
        'StartIndex?': 'string',
        'MaxIndex?': 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PAPDIS/run',
    sValidator(
      'query',
      type({
        EmployerKey: 'string',
        PayScheduleKey: 'string',
        TaxYear: 'string',
        'PaymentDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        PensionKey: 'string',
        MessageFunctionCode: 'string',
        'TransformDefinitionKey?': 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PASS/run',
    sValidator(
      'query',
      type({
        EmployerKey: 'string',
        PayScheduleKey: 'string',
        TaxYear: 'string',
        'PaymentDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        PensionKey: 'string',
        MessageFunctionCode: 'string',
        IntermediaryId: 'string',
        DocumentId: 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PAYDASHBOARD/run',
    sValidator(
      'query',
      type({
        EmployerKey: 'string',
        PayScheduleKey: 'string',
        TaxYear: 'string',
        'EmployeeCodes?': 'string',
        'TransformDefinitionKey?': 'string',
        'StartIndex?': 'string',
        'MaxIndex?': 'string',
        'PaymentDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        PublicationDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PAYSLIP3/run',
    sValidator(
      'query',
      type({
        EmployerKey: 'string',
        PayScheduleKey: 'string',
        TaxYear: 'string',
        'EmployeeCodes?': 'string',
        'TransformDefinitionKey?': 'string',
        'StartIndex?': 'string',
        'MaxIndex?': 'string',
        'PaymentDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PENLIABILITY/run',
    sValidator('query', type({ EmployerKey: 'string', TaxYear: 'string', PensionKey: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/:ReportDefinitionId',
    sValidator('param', type({ ReportDefinitionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Report/:ReportDefinitionId',
    sValidator('param', type({ ReportDefinitionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', ReportDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Report/:ReportDefinitionId',
    sValidator('param', type({ ReportDefinitionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/:ReportDefinitionId/run',
    sValidator('param', type({ ReportDefinitionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
