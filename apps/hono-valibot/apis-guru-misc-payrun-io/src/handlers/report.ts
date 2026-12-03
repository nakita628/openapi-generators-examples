import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ReportDefinitionSchema } from '../components'

export const reportHandler = new Hono()
  .get(
    '/Report/ACTPAYINS/run',
    sValidator(
      'query',
      v.object({
        EmployerKey: v.string(),
        EmployeeKey: v.string(),
        ActiveOn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        FromDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        ToDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        Type: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/AOELIABILITY/run',
    sValidator(
      'query',
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        TaxPeriod: v.optional(v.string()),
        TransformDefinitionKey: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/DPSMSG/run',
    sValidator(
      'query',
      v.object({
        EmployerKey: v.string(),
        FromDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        ToDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        MessageTypes: v.optional(v.string()),
        MessageStatuses: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/EMPSUM/run',
    sValidator(
      'query',
      v.object({
        EmployerKey: v.string(),
        ContextDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/GRO2NET/run',
    sValidator(
      'query',
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        TaxPeriod: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/HOLBAL/run',
    sValidator(
      'query',
      v.object({
        EmployerKey: v.string(),
        HolidayYearEnd: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        EmployeeCodes: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/JOURNAL/run',
    sValidator(
      'query',
      v.object({
        EmployerKey: v.string(),
        PayFrequency: v.string(),
        TaxYear: v.string(),
        TaxPeriod: v.optional(v.string()),
        LedgerTarget: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/LASTPAYDATE/run',
    sValidator('query', v.object({ EmployerKey: v.string(), EmployeeKey: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/NETPAY/run',
    sValidator(
      'query',
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        TaxPeriod: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/NEXTPERIOD/run',
    sValidator('query', v.object({ EmployerKey: v.string(), PayScheduleKey: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P11SUM/run',
    sValidator(
      'query',
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P32/run',
    sValidator('query', v.object({ EmployerKey: v.string(), TaxYear: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P32SUM/run',
    sValidator('query', v.object({ EmployerKey: v.string(), TaxYear: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P45/run',
    sValidator(
      'query',
      v.object({
        EmployerKey: v.string(),
        EmployeeKey: v.string(),
        TransformDefinitionKey: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P60/run',
    sValidator(
      'query',
      v.object({
        EmployerKey: v.string(),
        TaxYear: v.string(),
        EmployeeCodes: v.optional(v.string()),
        TransformDefinitionKey: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PAPDIS/run',
    sValidator(
      'query',
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        PaymentDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        PensionKey: v.string(),
        MessageFunctionCode: v.string(),
        TransformDefinitionKey: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PASS/run',
    sValidator(
      'query',
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        PaymentDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        PensionKey: v.string(),
        MessageFunctionCode: v.string(),
        IntermediaryId: v.string(),
        DocumentId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PAYDASHBOARD/run',
    sValidator(
      'query',
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        EmployeeCodes: v.optional(v.string()),
        TransformDefinitionKey: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
        PaymentDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        PublicationDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PAYSLIP3/run',
    sValidator(
      'query',
      v.object({
        EmployerKey: v.string(),
        PayScheduleKey: v.string(),
        TaxYear: v.string(),
        EmployeeCodes: v.optional(v.string()),
        TransformDefinitionKey: v.optional(v.string()),
        StartIndex: v.optional(v.string()),
        MaxIndex: v.optional(v.string()),
        PaymentDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PENLIABILITY/run',
    sValidator(
      'query',
      v.object({ EmployerKey: v.string(), TaxYear: v.string(), PensionKey: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/:ReportDefinitionId',
    sValidator('param', v.object({ ReportDefinitionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Report/:ReportDefinitionId',
    sValidator('param', v.object({ ReportDefinitionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', ReportDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Report/:ReportDefinitionId',
    sValidator('param', v.object({ ReportDefinitionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/:ReportDefinitionId/run',
    sValidator('param', v.object({ ReportDefinitionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
