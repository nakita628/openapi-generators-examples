import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ApiV1EmployeesIndexSerializerSchema,
  ApiV1GroupsIndexResponseSchema,
  ApiV1PositionIndexResponseSchema,
  ApiV1UsersMeSerializerSchema,
  ApiV1EmployeeGroupMembershipsIndexSerializerSchema,
  ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema,
  ApiV1CompaniesEmployeeSerializerSchema,
  ApiV1EmployeesWorkRecordSummarySerializerSchema,
  ApiV1EmployeesWorkRecordSerializerSchema,
  LegacyApiV1EmployeesWorkRecordSerializerSchema,
  ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema,
  ApiV1EmployeesControllerShowResponseSchema,
  ApiV1EmployeesControllerCreateResponseSchema,
  ApiV1EmployeesControllerCreateBodySchema,
  ApiV1EmployeesControllerUpdateResponseSchema,
  ApiV1EmployeesControllerUpdateBodySchema,
  ApiV1EmployeesProfileRulesControllerShowResponseSchema,
  ApiV1EmployeesProfileRulesControllerUpdateResponseSchema,
  ApiV1EmployeesProfileRulesControllerUpdateBodySchema,
  ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema,
  ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema,
  ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema,
  ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema,
  ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema,
  ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema,
  ApiV1EmployeesDependentRulesControllerIndexResponseSchema,
  ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema,
  ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema,
  ApiV1EmployeesBankAccountRulesControllerShowResponseSchema,
  ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema,
  ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema,
  ApiV1EmployeesBasicPayRulesControllerShowResponseSchema,
  ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema,
  ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema,
  ApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
  LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
  ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema,
  ApiV1EmployeesTimeClocksControllerIndexResponseSchema,
  ApiV1EmployeesTimeClocksControllerShowResponseSchema,
  ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema,
  ApiV1EmployeesTimeClocksControllerCreateResponseSchema,
  ApiV1EmployeesTimeClocksControllerCreateBodySchema,
  ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema,
  ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema,
  ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema,
  ApiV1GroupCreateRequestSchema,
  ApiV1GroupResponseSchema,
  ApiV1GroupUpdateRequestSchema,
  ApiV1PositionResponseSchema,
  ApiV1PositionRequestSchema,
  ApiV1MonthlyAttendanceIndexResponseSchema,
  ApiV1MonthlyAttendanceResponseSchema,
  ApiV1MonthlyAttendanceCreateRequestSchema,
  ApiV1MonthlyAttendanceUpdateRequestSchema,
  ApiV1WorkTimeIndexResponseParamsSchema,
  ApiV1WorkTimeResponseParamsSchema,
  ApiV1PaidHolidayIndexResponseSchema,
  ApiV1PaidHolidayResponseSchema,
  ApiV1PaidHolidayRequestSchema,
  LegacyApiV1PaidHolidayRequestSchema,
  ApiV1specialHolidayIndexResponseSchema,
  ApiV1specialHolidayResponseSchema,
  ApiV1specialHolidayRequestSchema,
  ApiV1OvertimeWorkIndexResponseSchema,
  ApiV1OvertimeWorkResponseSchema,
  ApiV1OvertimeWorkRequestSchema,
  ApiV1ApprovalActionRequestSchema,
  ApiV1ApprovalFlowRoutesIndexResponseSchema,
  ApiV1ApprovalFlowRouteResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema,
  ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema,
  ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema,
  ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema,
  ApiV1EmployeesAttendanceTagsControllerShowResponseSchema,
  ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema,
  ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema,
  ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema,
  ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema,
  ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema,
  ApiV1EmployeesGroupMembershipsIndexSerializerSchema,
  ApiV1AllowancesIndexResponseSchema,
  ApiV1AllowanceResponseSchema,
  ApiV1DeductionsIndexResponseSchema,
  ApiV1DeductionResponseSchema,
  ApiV1DeductionsControllerCreateBodySchema,
  ApiV1AllowancesControllerCreateBodySchema,
  ApiV1EmployeesAllowanceRuleSerializerSchema,
  ApiV1EmployeesDeductionRuleSerializerSchema,
  ApiV1EmployeesDeductionRulesControllerUpdateBodySchema,
  ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema,
  ErrorSchema,
  UnauthorizedErrorSchema,
  ForbiddenErrorSchema,
  AccessDeniedErrorSchema,
  NotfoundErrorSchema,
  InternalServerErrorSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/users/me',
    describeRoute({
      tags: ['ログインユーザー'],
      summary: 'ログインユーザーの取得',
      description:
        '<h2 id="">概要</h2>\n<p>このリクエストの認可セッションにおけるログインユーザーの情報を返します。</p>\n<p>freee人事労務では一人のログインユーザーを複数の事業所に関連付けられるため、このユーザーと関連のあるすべての事業所の情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>他のAPIのパラメータとしてcompany_idが求められる場合は、このAPIで取得したcompany_idを使用します。</li>\n  <li>給与計算対象外の従業員のemployee_idとdisplay_nameは取得できません。</li>\n</ul>',
      operationId: 'get_users_me',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1UsersMeSerializerSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/companies/:company_id/employees',
    describeRoute({
      tags: ['従業員'],
      summary: '全期間の従業員一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所に所属する従業員をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>退職ユーザーも含めて取得可能です。</li>\n</ul>',
      operationId: 'get_company_employees',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ApiV1CompaniesEmployeeSerializerSchema)),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              )
              .annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
          with_no_payroll_calculation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees',
    describeRoute({
      tags: ['従業員'],
      summary: '従業員一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した対象年月に事業所に所属する従業員をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>指定した年月に退職済みユーザーは取得できません。</li>\n  <li>保険料計算方法が自動計算の場合、対応する保険料の直接指定金額は無視されnullが返されます。(例: 給与計算時の健康保険料の計算方法が自動計算の場合、給与計算時の健康保険料の直接指定金額はnullが返されます)</li>\n  <li>事業所が定額制の健康保険組合に加入している場合、保険料の直接指定金額は無視されnullが返されます。</li>\n</ul>',
      operationId: 'get_employees',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1EmployeesIndexSerializerSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(12),
            ),
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              )
              .annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
          with_no_payroll_calculation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/employees',
    describeRoute({
      tags: ['従業員'],
      summary: '従業員の作成',
      description:
        '<h2 id="">概要</h2>\n<p>従業員を新規作成します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'create_employee',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiV1EmployeesControllerCreateResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ApiV1EmployeesControllerCreateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:id',
    describeRoute({
      tags: ['従業員'],
      summary: '従業員の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定したIDの従業員を返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>指定した年月に退職済みユーザーは取得できません。</li>\n  <li>保険料計算方法が自動計算の場合、対応する保険料の直接指定金額は無視されnullが返されます。(例: 給与計算時の健康保険料の計算方法が自動計算の場合、給与計算時の健康保険料の直接指定金額はnullが返されます)</li>\n  <li>事業所が定額制の健康保険組合に加入している場合、保険料の直接指定金額は無視されnullが返されます。</li>\n</ul>',
      operationId: 'get_employee',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiV1EmployeesControllerShowResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(12),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/employees/:id',
    describeRoute({
      tags: ['従業員'],
      summary: '従業員の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'update_employee',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiV1EmployeesControllerUpdateResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiV1EmployeesControllerUpdateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/employees/:id',
    describeRoute({
      tags: ['従業員'],
      summary: '従業員の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定したIDの従業員を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'destroy_employee',
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/profile_rule',
    describeRoute({
      tags: ['従業員の姓名・住所など'],
      summary: '従業員の姓名・住所などの取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員・日付の姓名などの情報を返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、給与計算対象外の従業員には非対応です。employee_idに給与計算対象外の従業員IDを指定した場合、本APIを利用できません。</li>\n</ul>',
      operationId: 'get_employee_profile_rule',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiV1EmployeesProfileRulesControllerShowResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(12),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/employees/:employee_id/profile_rule',
    describeRoute({
      tags: ['従業員の姓名・住所など'],
      summary: '従業員の姓名・住所などの更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の姓名・住所などを更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、給与計算対象外の従業員には非対応です。employee_idに給与計算対象外の従業員IDを指定した場合、本APIを利用できません。</li>\n</ul>',
      operationId: 'update_employee_profile_rule',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiV1EmployeesProfileRulesControllerUpdateResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ApiV1EmployeesProfileRulesControllerUpdateBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/health_insurance_rule',
    describeRoute({
      tags: ['従業員の健康保険'],
      summary: '従業員の健康保険の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員・日付の健康保険情報を返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>保険料計算方法が自動計算の場合、対応する保険料の直接指定金額は無視されnullが返されます。(例: 給与計算時の健康保険料の計算方法が自動計算の場合、給与計算時の健康保険料の直接指定金額はnullが返されます)</li>\n</ul>',
      operationId: 'get_employee_health_insurance_rule',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeesHealthInsuranceRulesControllerShowResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            )
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            )
            .annotate({ jsonSchemaExamples: [1] }),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            )
            .annotate({ jsonSchemaExamples: [2021] }),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/employees/:employee_id/health_insurance_rule',
    describeRoute({
      tags: ['従業員の健康保険'],
      summary: '従業員の健康保険の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の健康保険情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>保険料計算方法が自動計算の場合、対応する保険料の直接指定金額は無視されnullが返されます。(例: 給与計算時の健康保険料の計算方法が自動計算の場合、給与計算時の健康保険料の直接指定金額はnullが返されます)</li>\n  <li>事業所が定額制の健康保険組合に加入している場合、保険料の直接指定金額は無視されnullが返されます。</li>\n  <li>事業所が定額制の健康保険組合に加入している場合、保険料の計算方法と保険料の更新はできません。</li>\n</ul>',
      operationId: 'update_employee_health_insurance_rule',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeesHealthInsuranceRulesControllerUpdateResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            )
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ApiV1EmployeesHealthInsuranceRulesControllerUpdateBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/welfare_pension_insurance_rule',
    describeRoute({
      tags: ['従業員の厚生年金保険'],
      summary: '従業員の厚生年金保険の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員・日付の厚生年金保険情報を返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>保険料計算方法が自動計算の場合、対応する保険料の直接指定金額は無視されnullが返されます。(例: 給与計算時の厚生年金保険料の計算方法が自動計算の場合、給与計算時の厚生年金保険料の直接指定金額はnullが返されます)</li>\n</ul>',
      operationId: 'get_employee_welfare_pension_insurance_rule',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeesWelfarePensionInsuranceRulesControllerShowResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(12),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/employees/:employee_id/welfare_pension_insurance_rule',
    describeRoute({
      tags: ['従業員の厚生年金保険'],
      summary: '従業員の厚生年金保険の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の厚生年金保険情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>保険料計算方法が自動計算の場合、対応する保険料の直接指定金額は無視されnullが返されます。(例: 給与計算時の厚生年金保険料の計算方法が自動計算の場合、給与計算時の厚生年金保険料の直接指定金額はnullが返されます)</li>\n</ul>',
      operationId: 'update_employee_welfare_pension_insurance_rule',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        ApiV1EmployeesWelfarePensionInsuranceRulesControllerUpdateBodySchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/dependent_rules',
    describeRoute({
      tags: ['従業員の家族情報'],
      summary: '従業員の家族情報の取得',
      description: '<h2 id="">概要</h2>\n<p>指定した従業員・日付の家族情報を返します。</p>',
      operationId: 'get_employee_dependent_rules',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeesDependentRulesControllerIndexResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(12),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/employees/:employee_id/dependent_rules/bulk_update',
    describeRoute({
      tags: ['従業員の家族情報'],
      summary: '従業員の家族情報の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の家族情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>idがない場合は新規作成、destroyがtrueの場合は削除になります。</li>\n  <li>residence_type=live_in: 同居の場合、以下のパラメータに指定した値はWebに反映されません。</li>\n  <ul>\n    <li>zipcode1</li>\n    <li>zipcode2</li>\n    <li>prefecture_code</li>\n    <li>address</li>\n    <li>address_kana</li>\n    <li>annual_remittance_amount</li>\n  </ul>\n  <li>residence_type=non_resident: 別居(国外)の場合、以下のパラメータに指定した値はWebに反映されません。</li>\n  <ul>\n    <li>prefecture_code</li>\n  </ul>\n</ul>',
      operationId: 'bulk_update_employee_dependent_rules',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeesDependentRulesControllerBulkUpdateResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ApiV1EmployeesDependentRulesControllerBulkUpdateBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/bank_account_rule',
    describeRoute({
      tags: ['従業員の銀行口座'],
      summary: '従業員の銀行口座の取得',
      description: '<h2 id="">概要</h2>\n<p>指定した従業員・日付の銀行口座情報を返します。</p>',
      operationId: 'get_employee_bank_account_rule',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeesBankAccountRulesControllerShowResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(12),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/employees/:employee_id/bank_account_rule',
    describeRoute({
      tags: ['従業員の銀行口座'],
      summary: '従業員の銀行口座の更新',
      description: '<h2 id="">概要</h2>\n<p>指定した従業員の銀行口座1の情報を更新します。</p>',
      operationId: 'update_employee_bank_account_rule',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeesBankAccountRulesControllerUpdateResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ApiV1EmployeesBankAccountRulesControllerUpdateBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/basic_pay_rule',
    describeRoute({
      tags: ['従業員の基本給'],
      summary: '従業員の基本給の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員・日付の基本給情報を返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_employee_basic_pay_rule',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiV1EmployeesBasicPayRulesControllerShowResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            )
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            )
            .annotate({ jsonSchemaExamples: [1] }),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            )
            .annotate({ jsonSchemaExamples: [2021] }),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/employees/:employee_id/basic_pay_rule',
    describeRoute({
      tags: ['従業員の基本給'],
      summary: '従業員の基本給の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の基本給情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'update_employee_basic_pay_rule',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeesBasicPayRulesControllerUpdateResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            )
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ApiV1EmployeesBasicPayRulesControllerUpdateBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/allowance_rules',
    describeRoute({
      tags: ['従業員手当'],
      summary: '従業員の手当情報の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の手当情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_employee_allowance_rules',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    employee_allowance_rules: Schema.Array(
                      ApiV1EmployeesAllowanceRuleSerializerSchema,
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(12),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/employees/:employee_id/allowance_rules',
    describeRoute({
      tags: ['従業員手当'],
      summary: '従業員の手当情報の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の手当情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>賞与に紐づく手当（frequency=bonus）の場合、対象年月に賞与情報が登録されている必要があります。</li>\n</ul>',
      operationId: 'update_employee_allowance_rules',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    employee_allowance_rule: Schema.optionalKey(
                      ApiV1EmployeesAllowanceRuleSerializerSchema,
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
          year: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ).annotate({ description: '対象年', jsonSchemaExamples: [2024] }),
          month: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).annotate({ description: '対象月', jsonSchemaExamples: [6] }),
          employee_allowance_rule: Schema.Struct({
            allowance_id: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: '手当ID', jsonSchemaExamples: [1] }),
            amount: Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(-99999999),
              Schema.isLessThanOrEqualTo(99999999),
            ).annotate({ description: '金額（数値のみ）', jsonSchemaExamples: [30000] }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/employees/:employee_id/allowance_rules/:id',
    describeRoute({
      tags: ['従業員手当'],
      summary: '従業員の手当情報の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の手当情報を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'destroy_employee_allowance_rule',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(12),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/deduction_rules',
    describeRoute({
      tags: ['従業員控除'],
      summary: '従業員の控除情報の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の控除情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_employee_deduction_rules',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    employee_deduction_rules: Schema.Array(
                      ApiV1EmployeesDeductionRuleSerializerSchema,
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(12),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/employees/:employee_id/deduction_rules',
    describeRoute({
      tags: ['従業員控除'],
      summary: '従業員の控除情報の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の控除情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>賞与に紐づく控除（frequency=bonus）の場合、対象年月に賞与情報が登録されている必要があります。</li>\n</ul>',
      operationId: 'update_employee_deduction_rules',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeesDeductionRulesControllerUpdateResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(12),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ApiV1EmployeesDeductionRulesControllerUpdateBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/employees/:employee_id/deduction_rules/:id',
    describeRoute({
      tags: ['従業員控除'],
      summary: '従業員の控除情報の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の控除情報を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'destroy_employee_deduction_rule',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(12),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/profile_custom_fields',
    describeRoute({
      tags: ['従業員のカスタム項目'],
      summary: '従業員のカスタム項目の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員・日付のカスタム項目情報を返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>指定年月に在籍していない従業員および給与計算対象外の従業員ではデータが存在しないため、空の配列が返ります。</li>\n</ul>',
      operationId: 'get_employee_profile_custom_fields_rule',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeesProfileCustomFieldRulesControllerIndexResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            )
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            )
            .annotate({ jsonSchemaExamples: [1] }),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            )
            .annotate({ jsonSchemaExamples: [2021] }),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/work_records/:date',
    describeRoute({
      tags: ['勤怠'],
      summary: '勤怠の取得',
      description: '<h2 id="">概要</h2>\n<p>指定した従業員・日付の勤怠情報を返します。</p>',
      operationId: 'get_employee_work_record',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    ApiV1EmployeesWorkRecordSerializerSchema,
                    LegacyApiV1EmployeesWorkRecordSerializerSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/employees/:employee_id/work_records/:date',
    describeRoute({
      tags: ['勤怠'],
      summary: '勤怠の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の勤怠情報を更新します。</p>\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>振替出勤・振替休日・代休出勤・代休の登録はAPIでは行うことができません。</li>\n</ul>\n\n<h2 id="_2">examples</h2>\n<ul>\n  <li>出勤日について出退勤時刻および休憩時間を更新する場合は以下のようなパラメータをリクエストします。\n    <pre>\n      <code>\n      {\n        "company_id": 1,\n        "break_records": [\n          {\n            "clock_in_at": "2017-05-25 12:00:00",\n            "clock_out_at": "2017-05-25 13:00:00"\n          }\n        ],\n        "work_record_segments": [\n          {\n            "clock_in_at": "2017-05-25 09:10:00",\n            "clock_out_at": "2017-05-25 18:20:00"\n          }\n        ]\n      }\n      </code>\n    </pre>\n  </li>\n\n  <li>勤務パターンや既定の所定労働時間を変更する場合は use_default_work_pattern に false を指定するとともに、各設定を上書きするパラメータをリクエストします。\n    <pre>\n      <code>\n      {\n        "company_id": 1,\n        "break_records": [\n          {\n            "clock_in_at": "2017-05-25 12:00:00",\n            "clock_out_at": "2017-05-25 13:00:00"\n          }\n        ],\n        "work_record_segments": [\n          {\n            "clock_in_at": "2017-05-25 09:10:00",\n            "clock_out_at": "2017-05-25 18:20:00"\n          }\n        ],\n        "day_pattern": "normal_day",\n        "normal_work_clock_in_at": "2017-05-25 11:00:00",\n        "normal_work_clock_out_at": "2017-12-20 20:00:00",\n        "normal_work_mins": 0,\n        "use_default_work_pattern": false\n      }\n      </code>\n    </pre>\n  </li>\n\n  <li>有給取得時の連携について半休の場合は通常勤務のように勤務開始・終了時間を指定しつつ、加えて以下の要素を指定することで API での勤怠をつけることができます。\n    <pre>\n      <code>\n      {\n        "company_id": 1,\n        "break_records": [\n          {\n            "clock_in_at": "2023-12-22 12:00:00",\n            "clock_out_at": "2023-12-22 13:00:00"\n          }\n        ],\n        "work_record_segments": [\n          {\n            "clock_in_at": "2017-05-25 09:10:00",\n            "clock_out_at": "2017-05-25 18:20:00"\n          }\n        ],\n        "paid_holidays": [\n          {\n            "type": "half"\n            "mins": 240\n          }\n        ]\n      }\n      </code>\n    </pre>\n  </li>\n\n  <li>有給取得時の連携について午前休または午後休の場合は通常勤務のように勤務開始・終了時間を指定しつつ、加えて以下の要素を指定することで API での勤怠をつけることができます。\n    <pre>\n      <code>\n      {\n        "company_id": 1,\n        "break_records": [\n          {\n            "clock_in_at": "2023-12-22 16:00:00",\n            "clock_out_at": "2023-12-22 16:30:00"\n          }\n        ],\n        "clock_in_at": "2023-12-22 14:00:00",\n        "clock_out_at": "2023-12-22 18:00:00",\n        "paid_holidays": [\n          {\n            "type": "morning_off"\n          }\n        ]\n      }\n      </code>\n    </pre>\n  </li>\n\n  <li>有給取得時の連携について半日単位の年次有給休暇と時間単位の年次有給休暇を同日に取得する場合は通常勤務のように勤務開始・終了時間を指定しつつ、加えて以下の要素を指定することで API での勤怠をつけることができます。\n    <pre>\n      <code>\n      {\n        "company_id": 1,\n        "break_records": [\n          {\n            "clock_in_at": "2023-12-22 16:00:00",\n            "clock_out_at": "2023-12-22 16:30:00"\n          }\n        ],\n        "clock_in_at": "2023-12-22 14:00:00",\n        "clock_out_at": "2023-12-22 18:00:00",\n        "paid_holidays": [\n          {\n            "type": "half",\n            "mins": 240\n          },\n          {\n            "type": "hourly",\n            "mins": 120\n          },\n        ]\n      }\n      </code>\n    </pre>\n  </li>\n\n  <li>特別休暇取得時の連携について全休の場合は以下の要素を指定することで API での勤怠をつけることができます。\n    <ul>\n      <li>special_holiday (全休の場合1.0を指定します)</li>\n      <li>special_holiday_setting_id (特別休暇設定IDを指定します)</li>\n    </ul>\n    <pre>\n      <code>\n      {\n        "company_id": 1,\n        "special_holiday": 1.0\n        "special_holiday_setting_id": 1\n      }\n      </code>\n    </pre>\n  </li>\n\n  <li>特別休暇取得時の連携について時間休の場合は通常勤務のように勤務開始・終了時間を指定しつつ、加えて以下の要素を指定することで API での勤怠をつけることができます。\n    <ul>\n      <li>special_holiday_setting_id (特別休暇設定IDを指定します)</li>\n      <li>hourly_special_holiday_mins (時間休により計上される所定労働時間を分で指定します)</li>\n    </ul>\n    <pre>\n      <code>\n      {\n        "company_id": 1,\n        "break_records": [\n          {\n            "clock_in_at": "2023-12-22 12:00:00",\n            "clock_out_at": "2023-12-22 13:00:00"\n          }\n        ],\n        "work_record_segments": [\n          {\n            "clock_in_at": "2017-05-25 09:10:00",\n            "clock_out_at": "2017-05-25 18:20:00"\n          }\n        ],\n        "special_holiday_setting_id": 1,\n        "hourly_special_holiday_mins": 120\n      }\n      </code>\n    </pre>\n  </li>\n\n  <li>特別休暇取得時の連携について午前休または午後休の場合は通常勤務のように勤務開始・終了時間を指定しつつ、加えて以下の要素を指定することで API での勤怠をつけることができます。\n    <ul>\n      <li>special_holiday_setting_id (特別休暇設定IDを指定します)</li>\n      <li>half_holiday_type (morning_off または afternoon_off を指定します)</li>\n    </ul>\n    <pre>\n      <code>\n      {\n        "company_id": 1,\n        "break_records": [\n          {\n            "clock_in_at": "2023-12-22 12:00:00",\n            "clock_out_at": "2023-12-22 12:30:00"\n          }\n        ],\n        "clock_in_at": "2023-12-22 09:00:00",\n        "clock_out_at": "2023-12-22 13:00:00",\n        "special_holiday_setting_id": 1,\n        "half_holiday_type": "afternoon_off"\n      }\n      </code>\n    </pre>\n  </li>\n\n  <li>欠勤を付ける場合は company_idとis_absence 以外のパラメータは必要ありません。\n    <pre>\n      <code>\n      {\n        "company_id": 1,\n        "is_absence": true\n      }\n      </code>\n    </pre>\n  </li>\n\n</ul>',
      operationId: 'update_employee_work_record',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1EmployeesWorkRecordSerializerSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          ApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
          LegacyApiV1EmployeesWorkRecordsControllerUpdateBodySchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/employees/:employee_id/work_records/:date',
    describeRoute({
      tags: ['勤怠'],
      summary: '勤怠の削除',
      description: '<h2 id="">概要</h2>\n<p>指定した従業員の勤怠情報を削除します。</p>',
      operationId: 'destroy_employee_work_record',
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/work_record_summaries/:year/:month',
    describeRoute({
      tags: ['勤怠情報サマリ'],
      summary: '勤怠情報月次サマリの取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員、月の勤怠情報のサマリを返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>work_recordsオプションにtrueを指定することで、明細となる日次の勤怠情報もあわせて返却します。</li>\n</ul>',
      operationId: 'get_employee_work_record_summary',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiV1EmployeesWorkRecordSummarySerializerSchema),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            )
            .annotate({ jsonSchemaExamples: [1] }),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            )
            .annotate({ jsonSchemaExamples: [2021] }),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          work_records: Schema.optionalKey(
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
  .put(
    '/api/v1/employees/:employee_id/work_record_summaries/:year/:month',
    describeRoute({
      tags: ['勤怠情報サマリ'],
      summary: '勤怠情報月次サマリの更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員、月の勤怠情報のサマリを更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>日毎の勤怠の更新はこのAPIではできません。日毎の勤怠の操作には勤怠APIを使用して下さい。</li>\n  <li>勤怠データが存在しない場合は新規作成、既に存在する場合は上書き更新されます。</li>\n  <li>値が設定された項目のみ更新されます。値が設定されなかった場合は自動的に0が設定されます。</li>\n</ul>',
      operationId: 'update_employee_work_record_summary',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiV1EmployeesWorkRecordSummarySerializerSchema),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            )
            .annotate({ jsonSchemaExamples: [1] }),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            )
            .annotate({ jsonSchemaExamples: [2021] }),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ApiV1EmployeesWorkRecordSummaryControllerUpdateBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/time_clocks',
    describeRoute({
      tags: ['タイムレコーダー(打刻)'],
      summary: '打刻一覧の取得',
      description: '<h2 id="">概要</h2>\n<p>指定した従業員・期間の打刻情報を返します。</p>',
      operationId: 'get_employee_time_clocks',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiV1EmployeesTimeClocksControllerIndexResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          from_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          to_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/employees/:employee_id/time_clocks',
    describeRoute({
      tags: ['タイムレコーダー(打刻)'],
      summary: '打刻の登録',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の打刻情報を登録します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>休憩開始の連続や退勤のみなど、整合性の取れていない打刻は登録できません。\n打刻可能種別の取得APIを呼ぶことで、その従業員がその時点で登録可能な打刻種別が取得できます。</li>\n\n  <li>出勤の打刻は</li>\n  <ul>\n    <li>前日の出勤時刻から24時間以内の場合、前日の退勤打刻が必須です。</li>\n    <li> 前日の出勤時刻から24時間経過している場合は、前日の退勤打刻がなくとも出勤打刻を登録することができます。</li>\n  </ul>\n\n  <li>退勤の打刻は</li>\n  <ul>\n    <li><a href=\\"https://support.freee.co.jp/hc/ja/articles/900004490226-%E5%8B%A4%E6%80%A0%E5%9F%BA%E6%9C%AC%E8%A8%AD%E5%AE%9A%E3%82%92%E8%A1%8C%E3%81%86#h_01EYPYTR9HZ7YB8V5F18VMD1BT"target=\\"_blank\\">『退勤を自動打刻する』</a>の設定を使用している場合は、出勤打刻から24時間経過しても退勤打刻がない場合に、退勤打刻が自動で登録されます。</li>\n    <li>すでに登録されている退勤打刻よりも後の時刻であれば上書き登録することができます。</li>\n  </ul>\n\n  <li>打刻が日をまたぐ場合は、base_date(打刻日)に前日の日付を指定してください。</li>\n\n  <li>datetime(打刻日時)を指定できるのは管理者の権限を持ったユーザーのみです。</li>\n</ul>',
      operationId: 'create_employee_time_clock',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiV1EmployeesTimeClocksControllerCreateResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ApiV1EmployeesTimeClocksControllerCreateBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/time_clocks/:id',
    describeRoute({
      tags: ['タイムレコーダー(打刻)'],
      summary: '打刻の取得',
      description: '<h2 id="">概要</h2>\n<p>指定した従業員・指定した打刻の詳細情報を返します。</p>',
      operationId: 'get_employee_time_clock',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiV1EmployeesTimeClocksControllerShowResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/time_clocks/available_types',
    describeRoute({
      tags: ['タイムレコーダー(打刻)'],
      summary: '打刻可能種別の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員・日付の打刻可能種別と打刻基準日を返します。</p>\n<p>例: すでに出勤した状態だと、休憩開始、退勤が配列で返ります。</p>',
      operationId: 'get_employee_time_clocks_available_types',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeesTimeClocksControllerAvailableTypesResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/special_holidays',
    describeRoute({
      tags: ['従業員の特別休暇'],
      summary: '従業員の特別休暇一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員に付与された特別休暇情報をリストで返します。</p>',
      operationId: 'get_employees_special_holidays',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    employee_special_holidays: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt32(),
                              Schema.isGreaterThanOrEqualTo(1),
                              Schema.isLessThanOrEqualTo(2147483647),
                            ).annotate({ description: '特別休暇付与ID', jsonSchemaExamples: [1] }),
                          ),
                          company_id: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt32(),
                              Schema.isGreaterThanOrEqualTo(1),
                              Schema.isLessThanOrEqualTo(2147483647),
                            ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
                          ),
                          employee_id: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt32(),
                              Schema.isGreaterThanOrEqualTo(1),
                              Schema.isLessThanOrEqualTo(2147483647),
                            ).annotate({ description: '従業員ID', jsonSchemaExamples: [1] }),
                          ),
                          special_holiday_setting_id: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt32(),
                              Schema.isGreaterThanOrEqualTo(1),
                              Schema.isLessThanOrEqualTo(2147483647),
                            ).annotate({ description: '特別休暇設定ID', jsonSchemaExamples: [1] }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: '特別休暇名称',
                              jsonSchemaExamples: ['育休'],
                            }),
                          ),
                          type_name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: '特別休暇・休業休職種別名',
                              jsonSchemaExamples: ['育児休業日'],
                            }),
                          ),
                          paid_type: Schema.optionalKey(
                            Schema.Literals(['paid', 'unpaid']).annotate({
                              description: '有給・無給区分（paid: 有給、unpaid: 無休）',
                              jsonSchemaExamples: ['paid'],
                            }),
                          ),
                          attendance_rate_calc_type: Schema.optionalKey(
                            Schema.Literals([
                              'in_workdays',
                              'not_in_workdays',
                              'not_in_total_workdays',
                            ]).annotate({
                              description:
                                '出勤率計算方法（in_workdays: 出勤日数に含める、not_in_workdays: 出勤日数に含めない、not_in_total_workdays: 全労働日に含めない）',
                              jsonSchemaExamples: ['in_workdays'],
                            }),
                          ),
                          usage_day: Schema.optionalKey(
                            Schema.Literals(['full', 'half', 'hour']).annotate({
                              description: '最小消化単位（full: 全休、half: 半休、hour: 時間休）',
                              jsonSchemaExamples: ['half'],
                            }),
                          ),
                          valid_date_from: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({
                              description: '有効期間開始日(YYYY-MM-DD)(例:2023-01-01)',
                            }),
                          ),
                          valid_date_to: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({
                              description: '有効期間終了日(YYYY-MM-DD)(例:2023-01-31)',
                            }),
                          ),
                          days: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt32(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(2147483647),
                            ).annotate({ description: '付与日数', jsonSchemaExamples: [2] }),
                          ),
                          used: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(999999999.9999),
                            ).annotate({ description: '使用数', jsonSchemaExamples: [0.5] }),
                          ),
                          num_days_and_hours_used: Schema.optionalKey(
                            Schema.Struct({
                              days: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: '日数', jsonSchemaExamples: [0.5] }),
                              ),
                              hours: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt32()).annotate({
                                  description: '時間数',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                            }).annotate({ description: '使用日数・時間数' }),
                          ),
                          left: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(999999999.9999),
                            ).annotate({ description: '残数', jsonSchemaExamples: [1.5] }),
                          ),
                          num_days_and_hours_left: Schema.optionalKey(
                            Schema.Struct({
                              days: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({ description: '日数', jsonSchemaExamples: [1.5] }),
                              ),
                              hours: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt32()).annotate({
                                  description: '時間数',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                            }).annotate({ description: '残日数・時間数' }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            )
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/attendance_tag_summaries/:year/:month',
    describeRoute({
      tags: ['勤怠タグサマリ'],
      summary: '勤怠タグ月次サマリの取得',
      description:
        '<h2 id="">概要</h2>\n<p>\n  指定した従業員・年月の勤怠タグサマリの一覧を返します。<br />\n  年月は給与支払い月を指定してください。\n</p>',
      operationId: 'get_employees_attendance_tag_summaries',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeesAttendanceTagSummariesControllerShowResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            )
            .annotate({ jsonSchemaExamples: [2021] }),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/employees/:employee_id/attendance_tag_summaries/:year/:month',
    describeRoute({
      tags: ['勤怠タグサマリ'],
      summary: '勤怠タグ月次サマリの更新',
      description:
        '<h2 id="">概要</h2>\n<p>\n  指定した従業員・年月の勤怠タグサマリを更新します。<br />\n  年月は給与支払い月を指定してください。\n</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>指定した従業員・年月の勤怠タグサマリが存在する場合は、上書き更新されます。</li>\n  <li>指定がなかった勤怠タグは自動的に0が設定されます。</li>\n</ul>',
      operationId: 'update_employees_attendance_tag_summaries',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeesAttendanceTagSummariesControllerUpdateResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            )
            .annotate({ jsonSchemaExamples: [2021] }),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ApiV1EmployeesAttendanceTagSummariesControllerUpdateBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/attendance_tags',
    describeRoute({
      tags: ['勤怠タグ'],
      summary: '勤怠タグ一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の利用可能な勤怠タグの一覧を返します。</p>',
      operationId: 'get_employees_attendance_tags',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeesAttendanceTagsControllerIndexResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/attendance_tags/:date',
    describeRoute({
      tags: ['勤怠タグ'],
      summary: '勤怠タグと利用回数の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員・日付の勤怠タグと利用回数の一覧を返します。</p>',
      operationId: 'get_employees_attendance_tags_by_date',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiV1EmployeesAttendanceTagsControllerShowResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/employees/:employee_id/attendance_tags/:date',
    describeRoute({
      tags: ['勤怠タグ'],
      summary: '勤怠タグの更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員・日付の勤怠タグを更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>指定した従業員・日付の勤怠タグが存在する場合は、上書き更新されます。</li>\n  <li>指定がなかった勤怠タグは削除されます。</li>\n</ul>',
      operationId: 'update_employees_attendance_tags',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeesAttendanceTagsControllerUpdateResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ApiV1EmployeesAttendanceTagsControllerUpdateBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/salaries/employee_payroll_statements',
    describeRoute({
      tags: ['給与明細'],
      summary: '給与明細一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所に所属する従業員の給与明細をリストで返します。</p>\n<p>指定した年月に支払いのある給与明細が返されます。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>複数時給を設定している場合はpaymentsに内訳が返されます。</li>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>給与計算中の場合は、各パラメータはnullおよび空配列が返ります。</li>\n</ul>',
      operationId: 'get_salaries_employee_payroll_statements',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1SalariesEmployeePayrollStatementsControllerIndexResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(12),
            ),
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/salaries/employee_payroll_statements/:employee_id',
    describeRoute({
      tags: ['給与明細'],
      summary: '給与明細の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員ID、年月の給与明細を返します。</p>\n<p>指定した年月に支払いのある給与明細が返されます。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>複数時給を設定している場合はpaymentsに内訳が返されます。</li>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>給与計算中の場合は、各パラメータはnullおよび空配列が返ります。</li>\n</ul>\n\n<h2 id="_2">examples</h2>\n<pre>\n  <code>\n  {\n  "employee_payroll_statement": {\n    "id": 1,\n    "company_id": 1,\n    "employee_id": 1,\n    "employee_name": "給与 太郎",\n    "employee_display_name": "給与 太郎",\n    "employee_num": "001",\n    "pay_date": "2018-02-25",\n    "start_date": "2018-02-01",\n    "closing_date": "2018-02-28",\n    "variable_pay_start_date": "2018-01-01",\n    "variable_pay_closing_date": "2018-01-31",\n    "fixed": true,\n    "calc_status": "calculated",\n    "calculated_at": "2018-09-27T05:06:45.315Z",\n    "pay_calc_type": "monthly",\n    "board_member_remuneration_amount": "400000.0",\n    "basic_pay_amount": "300000.0",\n    "work_days": "21.0",\n    "normal_work_time": "8.0",\n    "normal_work_days": "21.0",\n    "work_mins_by_paid_holiday": "480.0",\n    "num_paid_holidays": "1.0",\n    "is_board_member": true,\n    "total_attendance_deduction_amount": "0.0",\n    "total_allowance_amount": "0.0",\n    "total_deduction_amount": "23830.0",\n    "total_deduction_employer_share": "16830.0",\n    "net_payment_amount": "277170.0",\n    "gross_payment_amount": "301000.0",\n    "total_worked_days_count": "21.0",\n    "total_taxable_payment_amount": "301000.0",\n    "total_expense_amount": "0.0",\n    "total_transfer_amount": "277170.0",\n    "total_annual_payment_amount": "600000.0",\n    "payments": [{ "name": "基本給", "amount": "300000.0"},{ "name": "残業代", "amount": "1000.0"}],\n    "deductions": [{"name": "所得税", "amount": "7000.0"}, {"name": "健康保険料", "amount": "16830.0"}],\n    "deductions_emloyers_share": [{"name": "健康保険料(会社負担分)", "amount": "16830.0"}],\n    "attendances": [{"name": "遅刻・早退", "time": "0.0", "amount": "0.0"}],\n    "overtime_pays": [{ "name": "時間外労働", "time": "60.0", "amount": "1000.0", "code": null }, { "name": "カスタム固定残業代", "time": null, "amount": "10000.0", "code": "a001" }],\n    "remark": "備考"\n    }\n  }\n  </code>\n</pre>',
      operationId: 'get_salaries_employee_payroll_statement',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1SalariesEmployeePayrollStatementsControllerShowResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(12),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/salaries/employee_payroll_statements/:employee_id/remark',
    describeRoute({
      tags: ['給与明細'],
      summary: '給与明細の備考の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の給与明細の備考を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'update_employee_payroll_statement_remark',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    employee_payroll_statement_remark: Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()).annotate({
                        description: '給与明細備考ID',
                      }),
                      employee_payroll_statement_id: Schema.Number.check(Schema.isInt()).annotate({
                        description: '給与明細ID',
                      }),
                      body: Schema.String.annotate({ description: '備考本文' }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '事業所ID', jsonSchemaExamples: [1] }),
          year: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2000),
            Schema.isLessThanOrEqualTo(2100),
          ).annotate({ description: '更新対象の年', jsonSchemaExamples: [2024] }),
          month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).annotate({ description: '更新対象の月', jsonSchemaExamples: [10] }),
          remark: Schema.Struct({
            body: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description: '備考本文（500 文字以内）',
              jsonSchemaExamples: ['備考の本文'],
            }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bonuses/employee_payroll_statements',
    describeRoute({
      tags: ['賞与明細'],
      summary: '賞与明細一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所に所属する従業員の賞与明細をリストで返します。</p>\n<p>指定した年月に支払いのある賞与明細が返されます。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_bonuses_employee_payroll_statements',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1BonusesEmployeePayrollStatementsIndexSerializerSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(12),
            ),
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              )
              .annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bonuses/employee_payroll_statements/:employee_id',
    describeRoute({
      tags: ['賞与明細'],
      summary: '賞与明細の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員ID、年月の賞与明細を返します。</p>\n<p>指定した年月に支払いのある賞与明細が返されます。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>\n\n<h2 id="_2">examples</h2>\n<pre>\n  <code>\n    {\n    "employee_payroll_statement": {\n      "id": 1,\n      "company_id": 1,\n      "employee_id": 1,\n      "employee_name": "給与 太郎",\n      "employee_display_name": "給与 太郎",\n      "employee_num": "001",\n      "closing_date": "2018-03-31",\n      "pay_date": "2018-03-31",\n      "fixed": true,\n      "calc_status": "calculated",\n      "calculated_at": "2018-09-27T05:06:45.315Z",\n      "bonus_amount": "300000.0",\n      "total_allowance_amount": "0.0",\n      "total_deduction_amount": "23830.0",\n      "net_payment_amount": "268000.0",\n      "gross_payment_amount": "330000.0",\n      "total_taxable_payment_amount": "330000.0",\n      "allowances": [{"name": "地域手当", "amount": "30000.0"}],\n      "deductions": [{"name": "所得税", "amount": "46000.0"}, {"name": "健康保険料", "amount": "16000.0"}],\n      "remark": "備考"\n    }\n    }\n  </code>\n</pre>',
      operationId: 'get_bonuses_employee_payroll_statement',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1BonusesEmployeePayrollStatementsControllerShowResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(12),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employee_group_memberships',
    describeRoute({
      tags: ['所属'],
      summary: '所属一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の指定日付時点における所属情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_employee_group_memberships',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiV1EmployeeGroupMembershipsIndexSerializerSchema),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          base_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
          with_no_payroll_calculation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          employee_ids: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 8192, {
                expected: 'a string of at most 8192 characters',
              }),
            ),
          ),
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              )
              .annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/employees/:employee_id/group_memberships',
    describeRoute({
      tags: ['所属'],
      summary: '従業員の所属取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の所属情報をリストで返します。</p>\n<p>base_dateを指定した場合は指定日付時点の所属情報を、base_dateを省略した場合は全期間の所属履歴を返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_employee_group_memberships_by_employee_id',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiV1EmployeesGroupMembershipsIndexSerializerSchema),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          base_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              )
              .annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups',
    describeRoute({
      tags: ['部門'],
      summary: '部門一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の指定日付時点における部門情報をリストで返します。</p>\n<p>部門APIの使い方については、<a href="https://developer.freee.co.jp/tips/groups-api-hierarchy" target="_blank">部門APIを利用した組織図の取得について</a> をご参照ください。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_groups',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1GroupsIndexResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups',
    describeRoute({
      tags: ['部門'],
      summary: '部門の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の部門を新規作成します。</p>\n<p>部門APIの使い方については、<a href="https://developer.freee.co.jp/tips/groups-api-hierarchy" target="_blank">部門APIを利用した組織図の取得について</a> をご参照ください。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'create_group',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1GroupResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ApiV1GroupCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/groups/:id',
    describeRoute({
      tags: ['部門'],
      summary: '部門の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の部門の情報を更新します。</p>\n<p>部門APIの使い方については、<a href="https://developer.freee.co.jp/tips/groups-api-hierarchy" target="_blank">部門APIを利用した組織図の取得について</a> をご参照ください。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'update_group',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1GroupResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiV1GroupUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/groups/:id',
    describeRoute({
      tags: ['部門'],
      summary: '部門の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の部門の情報を削除します。</p>\n<p>部門APIの使い方については、<a href="https://developer.freee.co.jp/tips/groups-api-hierarchy" target="_blank">部門APIを利用した組織図の取得について</a> をご参照ください。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'destroy_group',
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/allowances',
    describeRoute({
      tags: ['その他手当'],
      summary: 'その他手当一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所のその他手当情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_allowances',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1AllowancesIndexResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          frequency: Schema.optionalKey(
            Schema.Literals(['salary', 'salary_monthly', 'salary_this_month', 'bonus']),
          ),
          is_active: Schema.optionalKey(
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
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/allowances',
    describeRoute({
      tags: ['その他手当'],
      summary: 'その他手当の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所のその他手当を新規作成します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'create_allowance',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1AllowanceResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiV1AllowancesControllerCreateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/allowances/:id',
    describeRoute({
      tags: ['その他手当'],
      summary: 'その他手当の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所のその他手当情報を返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_allowance',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1AllowanceResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/deductions',
    describeRoute({
      tags: ['その他控除'],
      summary: 'その他控除一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所のその他控除情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_deductions',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1DeductionsIndexResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          frequency: Schema.optionalKey(
            Schema.Literals(['salary', 'salary_monthly', 'salary_this_month', 'bonus']),
          ),
          is_active: Schema.optionalKey(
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
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/deductions',
    describeRoute({
      tags: ['その他控除'],
      summary: 'その他控除の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所のその他控除を新規作成します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'create_deduction',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1DeductionResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiV1DeductionsControllerCreateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/deductions/:id',
    describeRoute({
      tags: ['その他控除'],
      summary: 'その他控除の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所のその他控除情報を返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_deduction',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1DeductionResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/positions',
    describeRoute({
      tags: ['役職'],
      summary: '役職一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の指定日付時点における役職情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'get_positions',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1PositionIndexResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/positions',
    describeRoute({
      tags: ['役職'],
      summary: '役職の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の役職を新規作成します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'create_position',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1PositionResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ApiV1PositionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/positions/:id',
    describeRoute({
      tags: ['役職'],
      summary: '役職の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の役職の情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n</ul>',
      operationId: 'update_position',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1PositionResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiV1PositionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/positions/:id',
    describeRoute({
      tags: ['役職'],
      summary: '役職の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の役職の情報を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>管理者権限を持ったユーザーのみ実行可能です。</li>\n  <li>従業員に役職が適用されている場合、従業員の役職情報も削除されます。</li>\n</ul>',
      operationId: 'destroy_position',
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/approval_requests/monthly_attendances',
    describeRoute({
      tags: ['月次勤怠締め申請'],
      summary: '月次勤怠締め申請一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の指定日付時点における月次勤怠締め申請情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_monthly_attendances',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceIndexResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          status: Schema.optionalKey(
            Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
              jsonSchemaExamples: ['in_progress'],
            }),
          ),
          application_number: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          start_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          approver_id: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          applicant_id: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          start_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          passed_auto_check: Schema.optionalKey(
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
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              )
              .annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/approval_requests/monthly_attendances',
    describeRoute({
      tags: ['月次勤怠締め申請'],
      summary: '月次勤怠締め申請の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の月次勤怠締め申請を新規作成します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'create_approval_requests_monthly_attendance',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/approval_requests/monthly_attendances/:id',
    describeRoute({
      tags: ['月次勤怠締め申請'],
      summary: '月次勤怠締め申請の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の月次勤怠締め申請情報を取得します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_monthly_attendance',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/approval_requests/monthly_attendances/:id',
    describeRoute({
      tags: ['月次勤怠締め申請'],
      summary: '月次勤怠締め申請の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の月次勤怠締め申請情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'update_approval_requests_monthly_attendance',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/approval_requests/monthly_attendances/:id',
    describeRoute({
      tags: ['月次勤怠締め申請'],
      summary: '月次勤怠締め申請の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の月次勤怠締め申請情報を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'destroy_approval_requests_monthly_attendance',
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/approval_requests/monthly_attendances/:id/actions',
    describeRoute({
      tags: ['月次勤怠締め申請'],
      summary: '月次勤怠締め申請の承認操作',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の月次勤怠締め申請情報を承認操作します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'action_approval_requests_monthly_attendance',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1MonthlyAttendanceResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiV1ApprovalActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/approval_requests/work_times',
    describeRoute({
      tags: ['勤務時間修正申請'],
      summary: '勤務時間修正申請一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の指定日付時点における勤務時間修正申請情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_work_times',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    work_times: Schema.Array(ApiV1WorkTimeIndexResponseParamsSchema),
                    total_count: Schema.Number.check(
                      Schema.isInt32(),
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(2147483647),
                    ).annotate({ description: '合計件数', jsonSchemaExamples: [1] }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          status: Schema.optionalKey(
            Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
              jsonSchemaExamples: ['in_progress'],
            }),
          ),
          application_number: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          start_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          approver_id: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          applicant_id: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          start_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          passed_auto_check: Schema.optionalKey(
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
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              )
              .annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/approval_requests/work_times',
    describeRoute({
      tags: ['勤務時間修正申請'],
      summary: '勤務時間修正申請の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の勤務時間修正を新規作成します。</p>\n\n<h2 id="_2">examples</h2>\n<ul>\n  <li>勤務時間を修正する場合は以下のようなパラメータを指定します。\n    <pre>\n      <code>\n        {\n          "company_id": 1,\n          "target_date": "2017-05-25",\n          "break_records": [\n            {\n              "clock_in_at": "12:00:00",\n              "clock_out_at": "13:00:00"\n            }\n          ],\n          "work_records": [\n            {\n              "clock_in_at": "09:10:00",\n              "clock_out_at": "18:20:00"\n            }\n          ],\n          "approval_flow_route_id": 1\n        }\n      </code>\n    </pre>\n  </li>\n</ul>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'create_approval_requests_work_time',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ work_time: ApiV1WorkTimeResponseParamsSchema }),
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '事業所ID（必須）', jsonSchemaExamples: [1] }),
          target_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ).annotate({ description: '対象日（必須）' }),
          clear_work_time: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'false: 勤務時間を修正する  \ntrue: 勤務時間を削除する\n\n勤務時間を削除する場合は以下のパラメータは指定しないでください。\n- work_records\n- lateness_mins\n- early_leaving_mins\n- break_records',
          }),
          work_records: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: '勤務時間のリスト' }),
          ),
          lateness_mins: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: '遅刻分の時間（分単位）',
            }),
          ),
          early_leaving_mins: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: '早退分の時間（分単位）',
            }),
          ),
          break_records: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: '休憩時間のリスト' }),
          ),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: '申請理由', jsonSchemaExamples: ['申請理由'] }),
          ),
          approval_flow_route_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '申請経路ID（必須）', jsonSchemaExamples: [1] }),
          approver_id: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: '承認者のユーザーID', jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/approval_requests/work_times/:id',
    describeRoute({
      tags: ['勤務時間修正申請'],
      summary: '勤務時間修正申請の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の勤務時間修正申請情報を取得します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_work_time',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1api~1v1~1approval_requests~1work_times/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/approval_requests/work_times/:id',
    describeRoute({
      tags: ['勤務時間修正申請'],
      summary: '勤務時間修正申請の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の勤務時間修正申請情報を更新します。</p>\n\n<h2 id="_2">examples</h2>\n<ul>\n  <li>勤務時間を修正する場合は以下のようなパラメータを指定します。\n    <pre>\n      <code>\n        {\n          "company_id": 1,\n          "target_date": "2017-05-25",\n          "break_records": [\n            {\n              "clock_in_at": "12:00:00",\n              "clock_out_at": "13:00:00"\n            }\n          ],\n          "work_records": [\n            {\n              "clock_in_at": "09:10:00",\n              "clock_out_at": "18:20:00"\n            }\n          ],\n          "approval_flow_route_id": 1\n        }\n      </code>\n    </pre>\n  </li>\n</ul>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'update_approval_requests_work_time',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1api~1v1~1approval_requests~1work_times/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Paths1api1v11approvalRequests1workTimesPostRequestBodyContentApplication1jsonSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/approval_requests/work_times/:id',
    describeRoute({
      tags: ['勤務時間修正申請'],
      summary: '勤務時間修正申請の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の勤務時間修正申請情報を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'destroy_approval_requests_work_time',
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/approval_requests/work_times/:id/actions',
    describeRoute({
      tags: ['勤務時間修正申請'],
      summary: '勤務時間修正申請の承認操作',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の勤務時間修正申請情報を承認操作します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'action_approval_requests_work_time',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1api~1v1~1approval_requests~1work_times/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiV1ApprovalActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/approval_requests/paid_holidays',
    describeRoute({
      tags: ['有給休暇申請'],
      summary: '有給休暇申請一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の指定日付時点における有給休暇申請情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_paid_holidays',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1PaidHolidayIndexResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          status: Schema.optionalKey(
            Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
              jsonSchemaExamples: ['in_progress'],
            }),
          ),
          application_number: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          start_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          approver_id: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          applicant_id: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          start_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          passed_auto_check: Schema.optionalKey(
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
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              )
              .annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/approval_requests/paid_holidays',
    describeRoute({
      tags: ['有給休暇申請'],
      summary: '有給休暇申請の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の有給休暇申請を新規作成します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'create_approval_requests_paid_holiday',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1PaidHolidayResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([ApiV1PaidHolidayRequestSchema, LegacyApiV1PaidHolidayRequestSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/approval_requests/paid_holidays/:id',
    describeRoute({
      tags: ['有給休暇申請'],
      summary: '有給休暇申請の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の有給休暇申請情報を取得します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_paid_holiday',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1PaidHolidayResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/approval_requests/paid_holidays/:id',
    describeRoute({
      tags: ['有給休暇申請'],
      summary: '有給休暇申請の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の有給休暇申請情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'update_approval_requests_paid_holiday',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1PaidHolidayResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([ApiV1PaidHolidayRequestSchema, LegacyApiV1PaidHolidayRequestSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/approval_requests/paid_holidays/:id',
    describeRoute({
      tags: ['有給休暇申請'],
      summary: '有給休暇申請の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の有給休暇申請情報を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'destroy_approval_requests_paid_holiday',
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/approval_requests/paid_holidays/:id/actions',
    describeRoute({
      tags: ['有給休暇申請'],
      summary: '有給休暇申請の承認操作',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の有給休暇申請情報を承認操作します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>全休の有給休暇申請は承認されると申請者の有給の残数が減ります。</li>\n  <li>半休と時間休の有給休暇申請は承認されても申請者の有給の残数が減らない場合があります。以下の条件を満たす場合、申請者の有給の残数が減ります。</li>\n  <ul>\n    <li>申請承認後、申請者が申請の対象日に出勤打刻と退勤打刻をする。</li>\n    <li>申請承認前に、申請者が申請の対象日に勤怠を登録している。</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'action_approval_requests_paid_holiday',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1PaidHolidayResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiV1ApprovalActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/approval_requests/special_holidays',
    describeRoute({
      tags: ['特別休暇申請'],
      summary: '特別休暇申請一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の指定日付時点における特別休暇申請情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_special_holidays',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1specialHolidayIndexResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          status: Schema.optionalKey(
            Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
              jsonSchemaExamples: ['in_progress'],
            }),
          ),
          application_number: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          start_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          approver_id: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          applicant_id: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          start_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          passed_auto_check: Schema.optionalKey(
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
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              )
              .annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/approval_requests/special_holidays',
    describeRoute({
      tags: ['特別休暇申請'],
      summary: '特別休暇申請の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の特別休暇申請を新規作成します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'create_approval_requests_special_holiday',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1specialHolidayResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ApiV1specialHolidayRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/approval_requests/special_holidays/:id',
    describeRoute({
      tags: ['特別休暇申請'],
      summary: '特別休暇申請の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の特別休暇申請情報を取得します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_special_holiday',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1specialHolidayResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/approval_requests/special_holidays/:id',
    describeRoute({
      tags: ['特別休暇申請'],
      summary: '特別休暇申請の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の特別休暇申請情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'update_approval_requests_special_holiday',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1specialHolidayResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiV1specialHolidayRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/approval_requests/special_holidays/:id',
    describeRoute({
      tags: ['特別休暇申請'],
      summary: '特別休暇申請の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の特別休暇申請情報を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'destroy_approval_requests_special_holiday',
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/approval_requests/special_holidays/:id/actions',
    describeRoute({
      tags: ['特別休暇申請'],
      summary: '特別休暇申請の承認操作',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の特別休暇申請情報を承認操作します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>全休の特別休暇申請は承認されると申請者の特別休暇の残数が減ります。</li>\n  <li>半休と時間休の特別休暇申請は承認されても申請者の特別休暇の残数が減らない場合があります。以下の条件を満たす場合、申請者の特別休暇の残数が減ります。</li>\n  <ul>\n    <li>申請承認後、申請者が申請の対象日に出勤打刻と退勤打刻をする。</li>\n    <li>申請承認前に、申請者が申請の対象日に勤怠を登録している。</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'action_approval_requests_special_holiday',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1specialHolidayResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiV1ApprovalActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/approval_requests/overtime_works',
    describeRoute({
      tags: ['残業申請'],
      summary: '残業申請一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の指定日付時点における残業申請情報をリストで返します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_overtime_works',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1OvertimeWorkIndexResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          status: Schema.optionalKey(
            Schema.Literals(['draft', 'in_progress', 'approved', 'feedback']).annotate({
              jsonSchemaExamples: ['in_progress'],
            }),
          ),
          application_number: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          start_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_issue_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          approver_id: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          applicant_id: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          start_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_target_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          passed_auto_check: Schema.optionalKey(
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
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              )
              .annotate({ jsonSchemaExamples: [50] }),
          ),
          offset: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/approval_requests/overtime_works',
    describeRoute({
      tags: ['残業申請'],
      summary: '残業申請の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の残業申請を新規作成します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請の内容を勤怠に反映させるかの設定次第でリクエスト時に指定するパラメータが異なります。残業申請に必要な設定情報の取得APIで確認してください。</li>\n  <ul>\n    <li>勤怠に反映する設定の場合</li>\n    <ul>\n      <li>設定情報の取得APIで受け取った値を用いてパラメータを指定します。</li>\n      <li>早出（early_work_start_at, early_work_end_at）か残業（overtime_work_start_at, overtime_work_end_at）のどちらか、もしくは両方を指定してください。</li>\n      <ul>\n        <li>早出・残業両方とも指定しなかった場合は取り消し申請となります。対象日の承認済み残業申請は全て取り消され、打刻データがあれば勤怠に反映し直します。</li>\n      </ul>\n      <li>早出の終了時刻（early_work_end_at）は所定の出勤時刻と同じ、残業の開始時刻（overtime_work_start_at）は所定の退勤時刻と同じ時刻を指定する必要があります。</li>\n      <li>早出・残業の時刻に指定できる分の単位はそれぞれ設定（early_work_mins_unit, overtime_work_mins_unit）の通りです。</li>\n    </ul>\n    <li>勤怠に反映しない設定の場合</li>\n    <ul>\n      <li>残業開始（start_at）と残業終了（end_at）を指定してください。</li>\n    </ul>\n  </ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'create_approval_requests_overtime_work',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1OvertimeWorkResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ApiV1OvertimeWorkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/approval_requests/overtime_works/:id',
    describeRoute({
      tags: ['残業申請'],
      summary: '残業申請の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の残業申請情報を取得します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_overtime_work',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1OvertimeWorkResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/approval_requests/overtime_works/:id',
    describeRoute({
      tags: ['残業申請'],
      summary: '残業申請の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の残業申請情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請の内容を勤怠に反映させるかの設定次第でリクエスト時に指定するパラメータが異なります。残業申請に必要な設定情報の取得APIで確認してください。</li>\n  <ul>\n    <li>勤怠に反映する設定の場合</li>\n    <ul>\n      <li>設定情報の取得APIで受け取った値を用いてパラメータを指定します。</li>\n      <li>早出（early_work_start_at, early_work_end_at）か残業（overtime_work_start_at, overtime_work_end_at）のどちらか、もしくは両方を指定してください。</li>\n      <ul>\n        <li>早出・残業両方とも指定しなかった場合は取り消し申請となります。対象日の承認済み残業申請は全て取り消され、打刻データがあれば勤怠に反映し直します。</li>\n      </ul>\n      <li>早出の終了時刻（early_work_end_at）は所定の出勤時刻と同じ、残業の開始時刻（overtime_work_start_at）は所定の退勤時刻と同じ時刻を指定する必要があります。</li>\n      <li>早出・残業の時刻に指定できる分の単位はそれぞれ設定（early_work_mins_unit, overtime_work_mins_unit）の通りです。</li>\n    </ul>\n    <li>勤怠に反映しない設定の場合</li>\n    <ul>\n      <li>残業開始（start_at）と残業終了（end_at）を指定してください。</li>\n    </ul>\n  </ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'update_approval_requests_overtime_work',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1OvertimeWorkResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiV1OvertimeWorkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/approval_requests/overtime_works/:id',
    describeRoute({
      tags: ['残業申請'],
      summary: '残業申請の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の残業申請情報を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'destroy_approval_requests_overtime_work',
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/approval_requests/overtime_works/:id/actions',
    describeRoute({
      tags: ['残業申請'],
      summary: '残業申請の承認操作',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の残業申請情報を承認操作します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n  <li>申請者と承認者が同一ユーザーの場合、feedback(差戻し)をするとレスポンスは以下のようになります。</li>\n  <ul>\n    <li>status: draft</li>\n    <li>approval_flow_logs.action: cancel</li>\n  </ul>\n</ul>',
      operationId: 'action_approval_requests_overtime_work',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1OvertimeWorkResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApiV1ApprovalActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/approval_requests/overtime_works/setting',
    describeRoute({
      tags: ['残業申請'],
      summary: '残業申請に必要な設定情報の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員・日付の残業申請に必要な設定情報を取得します。</p>\n<ul>\n  <li>取得できる設定の一覧</li>\n  <ul>\n    <li>勤怠カレンダーに申請を反映するかどうかの設定</li>\n    <ul>\n      <li>この設定により、残業申請の作成や更新のリクエスト時に使用するパラメータが変わります。詳細は、残業申請の作成や更新の仕様を参照してください。</li>\n    </ul>\n    <li>所定の出退勤時間</li>\n    <ul>\n      <li>反映あり申請の場合、残業申請の作成や更新のリクエスト時に所定の出退勤時間が必要になります。詳細は、残業申請の作成や更新の仕様を参照してください。</li>\n    </ul>\n    <li>申請で指定できる分の単位</li>\n    <ul>\n      <li>反映あり申請の場合、勤務賃金設定の申請の単位設定によって、残業申請できる分単位が変わります。</li>\n    </ul>\n  </ul>\n</ul>',
      operationId: 'get_approval_requests_overtime_work_setting',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    start_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: '所定出勤時刻', jsonSchemaExamples: ['12:00'] }),
                    ),
                    end_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: '所定退勤時刻', jsonSchemaExamples: ['23:59'] }),
                    ),
                    should_reflect_in_work_record: Schema.Boolean.annotate({
                      description: '勤務カレンダーに反映するかどうか',
                      jsonSchemaExamples: [true],
                    }),
                    early_work_mins_unit: Schema.optionalKey(
                      Schema.Array(
                        Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaExamples: [[0, 15, 30, 45]],
                        }),
                      ).annotate({ description: '早出に指定できる分の単位' }),
                    ),
                    overtime_work_mins_unit: Schema.optionalKey(
                      Schema.Array(
                        Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaExamples: [[0, 30]],
                        }),
                      ).annotate({ description: '残業に指定できる分の単位' }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          date: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/approval_flow_routes',
    describeRoute({
      tags: ['申請経路'],
      summary: '申請経路一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の申請経路一覧を取得する。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>指定した事業所の従業員に紐づくユーザーのみ実行可能です。</li>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_flow_routes',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApiV1ApprovalFlowRoutesIndexResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          included_user_id: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
          usage: Schema.optionalKey(
            Schema.Literals(['AttendanceWorkflow', 'PersonalDataWorkflow']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/approval_flow_routes/:id',
    describeRoute({
      tags: ['申請経路'],
      summary: '申請経路の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の申請経路を取得する。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>指定した事業所の従業員に紐づくユーザーのみ実行可能です。</li>\n  <li>申請経路、承認者の指定として部門役職データ連携を活用し、以下のいずれかを利用している申請と申請経路はAPI経由で参照は可能ですが、作成と更新、承認ステータスの変更ができません。</li>\n  <ul>\n    <li>役職指定（申請者の所属部門）</li>\n    <li>役職指定（申請時に部門指定）</li>\n    <li>部門および役職指定</li>\n  </ul>\n</ul>',
      operationId: 'get_approval_flow_route',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiV1ApprovalFlowRouteResponseSchema)),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/yearend_adjustments/:year/employees',
    describeRoute({
      tags: ['年末調整'],
      summary: '年末調整対象一覧の取得',
      description: '\n指定した年の年末調整対象のリスト返します。',
      operationId: 'get_yearend_adjustment_employees',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeeYearendAdjustmentControllerIndexResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/yearend_adjustments/:year/employees/:employee_id',
    describeRoute({
      tags: ['年末調整'],
      summary: '年末調整の取得',
      description:
        '指定した年、従業員IDの年末調整の詳細内容を返します。<br>\n年末調整対象外の従業員は、本人情報、給与・賞与、前職情報のみが取得できます。',
      operationId: 'get_yearend_adjustment_employee',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeeYearendAdjustmentControllerShowResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/yearend_adjustments/:year/employees/:employee_id',
    describeRoute({
      tags: ['年末調整'],
      summary: '年末調整従業員情報の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の姓名・住所などを更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
      operationId: 'put_yearend_adjustment_employee',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ApiV1EmployeeYearendAdjustmentControllerUpdateEmployeeBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/yearend_adjustments/:year/payroll_and_bonus/:employee_id',
    describeRoute({
      tags: ['年末調整'],
      summary: '年末調整従業員給与・賞与の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の給与・賞与を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
      operationId: 'put_yearend_adjustment_payroll_and_bonus',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        ApiV1EmployeeYearendAdjustmentControllerUpdatePayrollAndBonusBodySchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/yearend_adjustments/:year/dependents/:employee_id',
    describeRoute({
      tags: ['年末調整'],
      summary: '年末調整家族情報の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した年末調整の家族情報を更新します。</p>\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n  <li>idがない場合は新規作成、destroyがtrueの場合は削除になります。</li>\n</ul>',
      operationId: 'put_yearend_adjustment_dependents',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ApiV1EmployeeYearendAdjustmentControllerUpdateDependentsBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/yearend_adjustments/:year/previous_jobs/:employee_id',
    describeRoute({
      tags: ['年末調整'],
      summary: '年末調整従業員前職情報の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の前職情報を更新します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
      operationId: 'put_yearend_adjustment_previous_job',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        ApiV1EmployeeYearendAdjustmentControllerUpdatePreviousJobBodySchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/yearend_adjustments/:year/previous_jobs/:employee_id',
    describeRoute({
      tags: ['年末調整'],
      summary: '年末調整従業員前職情報の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の前職情報を削除します。</p>\n\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
      operationId: 'destroy_yearend_adjustment_previous_job',
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/yearend_adjustments/:year/insurances/:employee_id',
    describeRoute({
      tags: ['年末調整'],
      summary: '年末調整従業員保険料情報の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の保険料情報を作成します。</p>\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
      operationId: 'post_yearend_adjustment_insurances',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/yearend_adjustments/:year/insurances/:employee_id/:id',
    describeRoute({
      tags: ['年末調整'],
      summary: '年末調整従業員保険料情報の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の保険料情報を更新します。</p>\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n  <li>certification_type="xml"の場合、recipient_first_name、recipient_last_name、recipient_relationshipのみが更新の対象となります。</li>\n</ul>',
      operationId: 'put_yearend_adjustment_insurances',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ApiV1EmployeeYearendAdjustmentControllerUpdateInsuranceBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/yearend_adjustments/:year/insurances/:employee_id/:id',
    describeRoute({
      tags: ['年末調整'],
      summary: '年末調整従業員保険料情報の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の保険料情報を削除します。</p>\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
      operationId: 'destroy_yearend_adjustment_insurances',
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/yearend_adjustments/:year/housing_loan_deductions/:employee_id',
    describeRoute({
      tags: ['年末調整'],
      summary: '年末調整従業員住宅ローン控除額の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の住宅ローン控除額を更新します。</p>\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
      operationId: 'put_yearend_adjustment_housing_loan_deduction',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    housing_loan_deduction: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt32(),
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(999999999),
                      ).annotate({ description: '住宅借入金等特別控除', jsonSchemaExamples: [1] }),
                    ),
                    housing_loans: Schema.optionalKey(
                      Schema.Array(
                        ApiV1EmployeeYearendAdjustmentHousingLoanSerializerSchema,
                      ).annotate({ description: '住宅ローン' }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({ description: '更新対象事業所ID（必須）', jsonSchemaExamples: [1] }),
          housing_loan_deduction: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(999999999),
          ).annotate({ description: '住宅借入金等特別控除（必須）', jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/yearend_adjustments/:year/housing_loans/:employee_id',
    describeRoute({
      tags: ['年末調整'],
      summary: '年末調整従業員住宅ローンの作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の住宅ローンを作成します。</p>\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
      operationId: 'post_yearend_adjustment_housing_loan',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/yearend_adjustments/:year/housing_loans/:employee_id/:id',
    describeRoute({
      tags: ['年末調整'],
      summary: '年末調整従業員住宅ローンの更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の住宅ローンを更新します。</p>\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
      operationId: 'put_yearend_adjustment_housing_loan',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        ApiV1EmployeeYearendAdjustmentControllerUpdateHousingLoanBodySchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/yearend_adjustments/:year/housing_loans/:employee_id/:id',
    describeRoute({
      tags: ['年末調整'],
      summary: '年末調整従業員住宅ローンの削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した従業員の住宅ローンを削除します。</p>\n<h2 id="_1">注意点</h2>\n<ul>\n  <li>本APIは、年末調整が確定済みの従業員には非対応です。</li>\n</ul>',
      operationId: 'destroy_yearend_adjustment_housing_loan',
      responses: {
        '204': { description: 'successful operation' },
        '400': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2000),
              Schema.isLessThanOrEqualTo(2100),
            ),
          employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
