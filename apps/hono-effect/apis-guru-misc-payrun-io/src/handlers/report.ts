import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { ReportDefinitionSchema } from '../components'

export const reportHandler = new Hono()
  .get(
    '/Report/ACTPAYINS/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          EmployeeKey: Schema.String,
          ActiveOn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          FromDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          ToDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          Type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/AOELIABILITY/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          PayScheduleKey: Schema.String,
          TaxYear: Schema.String,
          TaxPeriod: Schema.optionalKey(Schema.String),
          TransformDefinitionKey: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/DPSMSG/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          FromDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          ToDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          MessageTypes: Schema.optionalKey(Schema.String),
          MessageStatuses: Schema.optionalKey(Schema.String),
          StartIndex: Schema.optionalKey(Schema.String),
          MaxIndex: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/EMPSUM/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          ContextDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/GRO2NET/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          PayScheduleKey: Schema.String,
          TaxYear: Schema.String,
          TaxPeriod: Schema.optionalKey(Schema.String),
          StartIndex: Schema.optionalKey(Schema.String),
          MaxIndex: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/HOLBAL/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          HolidayYearEnd: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          EmployeeCodes: Schema.optionalKey(Schema.String),
          StartIndex: Schema.optionalKey(Schema.String),
          MaxIndex: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/JOURNAL/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          PayFrequency: Schema.String,
          TaxYear: Schema.String,
          TaxPeriod: Schema.optionalKey(Schema.String),
          LedgerTarget: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/LASTPAYDATE/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerKey: Schema.String, EmployeeKey: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/NETPAY/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          PayScheduleKey: Schema.String,
          TaxYear: Schema.String,
          TaxPeriod: Schema.optionalKey(Schema.String),
          StartIndex: Schema.optionalKey(Schema.String),
          MaxIndex: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/NEXTPERIOD/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerKey: Schema.String, PayScheduleKey: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P11SUM/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          PayScheduleKey: Schema.String,
          TaxYear: Schema.String,
          StartIndex: Schema.optionalKey(Schema.String),
          MaxIndex: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P32/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerKey: Schema.String, TaxYear: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P32SUM/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ EmployerKey: Schema.String, TaxYear: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P45/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          EmployeeKey: Schema.String,
          TransformDefinitionKey: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/P60/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          TaxYear: Schema.String,
          EmployeeCodes: Schema.optionalKey(Schema.String),
          TransformDefinitionKey: Schema.optionalKey(Schema.String),
          StartIndex: Schema.optionalKey(Schema.String),
          MaxIndex: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PAPDIS/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          PayScheduleKey: Schema.String,
          TaxYear: Schema.String,
          PaymentDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          PensionKey: Schema.String,
          MessageFunctionCode: Schema.String,
          TransformDefinitionKey: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PASS/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          PayScheduleKey: Schema.String,
          TaxYear: Schema.String,
          PaymentDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          PensionKey: Schema.String,
          MessageFunctionCode: Schema.String,
          IntermediaryId: Schema.String,
          DocumentId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PAYDASHBOARD/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          PayScheduleKey: Schema.String,
          TaxYear: Schema.String,
          EmployeeCodes: Schema.optionalKey(Schema.String),
          TransformDefinitionKey: Schema.optionalKey(Schema.String),
          StartIndex: Schema.optionalKey(Schema.String),
          MaxIndex: Schema.optionalKey(Schema.String),
          PaymentDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          PublicationDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PAYSLIP3/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          PayScheduleKey: Schema.String,
          TaxYear: Schema.String,
          EmployeeCodes: Schema.optionalKey(Schema.String),
          TransformDefinitionKey: Schema.optionalKey(Schema.String),
          StartIndex: Schema.optionalKey(Schema.String),
          MaxIndex: Schema.optionalKey(Schema.String),
          PaymentDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/PENLIABILITY/run',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployerKey: Schema.String,
          TaxYear: Schema.String,
          PensionKey: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/:ReportDefinitionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ReportDefinitionId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Report/:ReportDefinitionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ReportDefinitionId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReportDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Report/:ReportDefinitionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ReportDefinitionId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Report/:ReportDefinitionId/run',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ReportDefinitionId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
