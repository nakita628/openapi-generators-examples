import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AddClientSecretSchema,
  AdditionalRateSchema,
  BenefitSetupSchema,
  EarningSchema,
  EmergencyContactSchema,
  EmployeeSchema,
  LocalTaxSchema,
  NonPrimaryStateTaxSchema,
  SensitiveDataSchema,
  StagedEmployeeSchema,
  StateTaxSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/companies/:companyId/codes/:codeResource',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, codeResource: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/customfields/:category',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, category: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/companies/:companyId/employees',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EmployeeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/companies/:companyId/employees/:employeeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EmployeeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/additionalRates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdditionalRateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/benefitSetup',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BenefitSetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/directDeposit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/earnings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/earnings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EarningSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/earnings/:earningCode',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EmergencyContactSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LocalTaxSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/localTaxes/:taxCode',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NonPrimaryStateTaxSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/paystatement/details/:year',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String, year: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String, year: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StateTaxSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/employees/:employeeId/sensitivedata',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/companies/:companyId/employees/:employeeId/sensitivedata',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, employeeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SensitiveDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/companies/:companyId/openapi',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/credentials/secrets',
    sValidator('json', Schema.toStandardSchemaV1(AddClientSecretSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/weblinkstaging/companies/:companyId/employees/newemployees',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(StagedEmployeeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
