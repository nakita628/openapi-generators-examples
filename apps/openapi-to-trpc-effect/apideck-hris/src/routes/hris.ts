import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AddressSchema,
  CompanyIdSchema,
  CompanyNameSchema,
  CreateDepartmentResponseSchema,
  CreateEmployeeResponseSchema,
  CreateHrisCompanyResponseSchema,
  CreateTimeOffRequestResponseSchema,
  CreatedAtSchema,
  CreatedBySchema,
  CurrencySchema,
  CustomFieldSchema,
  DeleteDepartmentResponseSchema,
  DeleteEmployeeResponseSchema,
  DeleteHrisCompanyResponseSchema,
  DeleteTimeOffRequestResponseSchema,
  DescriptionSchema,
  DivisionSchema,
  EmailSchema,
  EmployeeNumberSchema,
  EmployeesFilterSchema,
  EmployeesSortSchema,
  EmploymentStatusSchema,
  FirstNameSchema,
  GenderSchema,
  GetDepartmentResponseSchema,
  GetDepartmentsResponseSchema,
  GetEmployeePayrollResponseSchema,
  GetEmployeePayrollsResponseSchema,
  GetEmployeeResponseSchema,
  GetEmployeeSchedulesResponseSchema,
  GetEmployeesResponseSchema,
  GetHrisCompaniesResponseSchema,
  GetHrisCompanyResponseSchema,
  GetHrisJobResponseSchema,
  GetHrisJobsResponseSchema,
  GetPayrollResponseSchema,
  GetPayrollsResponseSchema,
  GetTimeOffRequestResponseSchema,
  GetTimeOffRequestsResponseSchema,
  IdSchema,
  LanguageSchema,
  LastNameSchema,
  MiddleNameSchema,
  PaymentUnitSchema,
  PayrollsFilterSchema,
  PhoneNumberSchema,
  PhotoUrlSchema,
  RowVersionSchema,
  TimeOffRequestsFilterSchema,
  TitleSchema,
  UpdateDepartmentResponseSchema,
  UpdateEmployeeResponseSchema,
  UpdateHrisCompanyResponseSchema,
  UpdateTimeOffRequestResponseSchema,
  UpdatedAtSchema,
  UpdatedBySchema,
  WebsiteSchema,
} from '../components'

const t = initTRPC.create()

export const hrisRouter = t.router({
  getHrisCompanies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetHrisCompaniesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHrisCompanies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          company_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'An Company Number, Company ID or Company Code, is a unique number that has been assigned to each company.',
              jsonSchemaExamples: ['123456-AB'],
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          debtor_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false], readOnly: true }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ jsonSchemaExamples: ['SpaceX'] }),
          ),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          id: Schema.optionalKey(IdSchema),
          legal_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['SpaceX'] }),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive', 'trial', 'other']).annotate({
              jsonSchemaExamples: ['active'],
            }),
          ),
          subdomain: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ jsonSchemaExamples: ['company'] }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
          websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateHrisCompanyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisCompaniesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetHrisCompanyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHrisCompaniesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteHrisCompanyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchHrisCompaniesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          company_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'An Company Number, Company ID or Company Code, is a unique number that has been assigned to each company.',
              jsonSchemaExamples: ['123456-AB'],
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          debtor_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false], readOnly: true }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ jsonSchemaExamples: ['SpaceX'] }),
          ),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          legal_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['SpaceX'] }),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive', 'trial', 'other']).annotate({
              jsonSchemaExamples: ['active'],
            }),
          ),
          subdomain: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ jsonSchemaExamples: ['company'] }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
          websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateHrisCompanyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisDepartments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDepartmentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHrisDepartments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2'] }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['R&D'] }),
          ),
          id: Schema.optionalKey(IdSchema),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Department name',
              jsonSchemaExamples: ['R&D'],
            }),
          ),
          parent_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Parent ID',
              jsonSchemaExamples: ['22345'],
              readOnly: true,
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDepartmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisDepartmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDepartmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHrisDepartmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteDepartmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchHrisDepartmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2'] }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['R&D'] }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Department name',
              jsonSchemaExamples: ['R&D'],
            }),
          ),
          parent_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Parent ID',
              jsonSchemaExamples: ['22345'],
              readOnly: true,
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateDepartmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisEmployees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          filter: Schema.optionalKey(EmployeesFilterSchema),
          sort: Schema.optionalKey(EmployeesSortSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEmployeesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHrisEmployees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          birthday: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description: 'The date of birth of the person.',
              jsonSchemaExamples: ['2000-08-12'],
            }),
          ),
          company_id: Schema.optionalKey(CompanyIdSchema),
          company_name: Schema.optionalKey(CompanyNameSchema),
          compensations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                currency: Schema.optionalKey(CurrencySchema),
                effective_date: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "The date on which a change to an employee's compensation takes effect.",
                    jsonSchemaExamples: ['2020-08-12'],
                    readOnly: false,
                  }),
                ),
                flsa_status: Schema.optionalKey(
                  Schema.Literals(['exempt', 'salaried-nonexempt', 'nonexempt', 'owner']).annotate({
                    description: 'The FLSA status for this compensation.',
                    readOnly: false,
                  }),
                ),
                id: Schema.optionalKey(IdSchema),
                job_id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The ID of the job to which the compensation belongs.',
                    jsonSchemaExamples: ['12345'],
                    readOnly: true,
                  }),
                ),
                payment_unit: Schema.optionalKey(PaymentUnitSchema),
                rate: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'The amount paid per payment unit.',
                    jsonSchemaExamples: [72000],
                    readOnly: false,
                  }),
                ),
              }).annotate({
                jsonSchemaExamples: [
                  {
                    effective_date: '2021-06-11',
                    flsa_status: 'nonexempt',
                    id: '3404301363494309004',
                    job_id: '3490439050957906679',
                    payment_unit: 'hour',
                    rate: 50,
                  },
                ],
              }),
            ),
          ),
          country_of_birth: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 2, {
                  expected: 'a string of 2 characters',
                }),
              ),
            ).annotate({
              description: 'Country code according to ISO 3166-1 alpha-2.',
              jsonSchemaExamples: ['US'],
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
          deceased_on: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description: 'The date the person deceased.',
              jsonSchemaExamples: ['2000-08-12'],
            }),
          ),
          deleted: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
          ),
          department: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
              jsonSchemaExamples: ['R&D'],
              jsonSchemaDeprecated: true,
            }),
          ),
          department_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Unique identifier of the department ID this employee belongs to.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          department_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Name of the department this employee belongs to.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          description: Schema.optionalKey(DescriptionSchema),
          dietary_preference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "Indicate the employee's dietary preference.",
              jsonSchemaExamples: ['Veggie'],
            }),
          ),
          direct_reports: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'The direct reports refer to the individuals who report directly to a person in the organizational hierarchy.',
              jsonSchemaExamples: [
                ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
              ],
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The name used to display the employee, often a combination of their first and last names.',
              jsonSchemaExamples: ['Technoking'],
            }),
          ),
          division: Schema.optionalKey(DivisionSchema),
          division_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Unique identifier of the division this employee belongs to.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          employee_number: Schema.optionalKey(EmployeeNumberSchema),
          employment_end_date: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An End Date is the date that the employee ended working at the company',
              jsonSchemaExamples: ['2028-10-26'],
            }),
          ),
          employment_role: Schema.optionalKey(
            Schema.Struct({
              sub_type: Schema.optionalKey(
                Schema.NullOr(Schema.Literals(['full_time', 'part_time', 'hourly'])).annotate({
                  description: 'The work schedule of the employee.',
                }),
              ),
              type: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Literals([
                    'contractor',
                    'employee',
                    'freelance',
                    'temp',
                    'internship',
                    'other',
                  ]),
                ).annotate({
                  description:
                    'The type of employment relationship the employee has with the organization.',
                }),
              ),
            }),
          ),
          employment_start_date: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A Start Date is the date that the employee started working at the company',
              jsonSchemaExamples: ['2021-10-26'],
            }),
          ),
          employment_status: Schema.optionalKey(EmploymentStatusSchema),
          first_name: Schema.optionalKey(FirstNameSchema),
          food_allergies: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: "Indicate the employee's food allergies.",
              jsonSchemaExamples: [['No allergies']],
            }),
          ),
          gender: Schema.optionalKey(GenderSchema),
          id: IdSchema,
          initials: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The initials of the person, usually derived from their first, middle, and last names.',
              jsonSchemaExamples: ['EM'],
            }),
          ),
          jobs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                compensation_rate: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'The rate of pay for the employee in their current job role.',
                    jsonSchemaExamples: [72000],
                  }),
                ),
                currency: Schema.optionalKey(CurrencySchema),
                employee_id: Schema.optionalKey(IdSchema),
                end_date: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ).annotate({
                    description:
                      'The date on which the employee leaves or is expected to leave their current job role.',
                    jsonSchemaExamples: ['2020-08-12'],
                  }),
                ),
                hired_at: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ).annotate({
                    description: 'The date on which the employee was hired by the organization',
                    jsonSchemaExamples: ['2020-08-12'],
                  }),
                ),
                id: Schema.optionalKey(IdSchema),
                is_primary: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: "Indicates whether this the employee's primary job.",
                    jsonSchemaExamples: [true],
                  }),
                ),
                location: Schema.optionalKey(AddressSchema),
                payment_unit: Schema.optionalKey(PaymentUnitSchema),
                role: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The position and responsibilities of the person within the organization.',
                    jsonSchemaExamples: ['Sales'],
                  }),
                ),
                start_date: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ).annotate({
                    description:
                      'The date on which the employee starts working in their current job role.',
                    jsonSchemaExamples: ['2020-08-12'],
                  }),
                ),
                title: Schema.optionalKey(TitleSchema),
              }),
            ),
          ),
          languages: Schema.optionalKey(Schema.Array(LanguageSchema)),
          last_name: Schema.optionalKey(LastNameSchema),
          leaving_reason: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals(['dismissed', 'resigned', 'redundancy', 'other']),
            ).annotate({
              description: 'The reason because the employment ended.',
              jsonSchemaExamples: ['resigned'],
            }),
          ),
          manager: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ),
                ).annotate({
                  description: 'The email address of the manager.',
                  jsonSchemaExamples: ['elon@musk.com'],
                }),
              ),
              employment_status: Schema.optionalKey(EmploymentStatusSchema),
              first_name: Schema.optionalKey(FirstNameSchema),
              id: Schema.optionalKey(IdSchema),
              last_name: Schema.optionalKey(LastNameSchema),
              name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The name of the manager, often a combination of their first and last names.',
                  jsonSchemaExamples: ['Elon Musk'],
                }),
              ),
            }),
          ),
          marital_status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The marital status of the employee.',
              jsonSchemaExamples: ['married'],
            }),
          ),
          middle_name: Schema.optionalKey(MiddleNameSchema),
          nationalities: Schema.optionalKey(
            Schema.Array(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The nationality of the person, represented as a two-letter country code according to ISO 3166-1 alpha-2.',
                jsonSchemaExamples: ['US'],
              }),
            ),
          ),
          partner: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                birthday: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ).annotate({ jsonSchemaExamples: ['2000-08-12'] }),
                ),
                deceased_on: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ).annotate({ jsonSchemaExamples: ['2000-08-12'] }),
                ),
                first_name: Schema.optionalKey(FirstNameSchema),
                gender: Schema.optionalKey(GenderSchema),
                id: Schema.optionalKey(IdSchema),
                initials: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['EM'] }),
                ),
                last_name: Schema.optionalKey(LastNameSchema),
                middle_name: Schema.optionalKey(MiddleNameSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'birthday',
                    'deceased_on',
                    'first_name',
                    'gender',
                    'id',
                    'initials',
                    'last_name',
                    'middle_name',
                  ].includes(key),
                ),
              ),
            ),
          ),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          photo_url: Schema.optionalKey(PhotoUrlSchema),
          preferred_language: Schema.optionalKey(LanguageSchema),
          preferred_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The name the employee prefers to be addressed by, which may be different from their legal name.',
              jsonSchemaExamples: ['Elon Musk'],
            }),
          ),
          pronouns: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The preferred pronouns of the person.',
              jsonSchemaExamples: ['she,her'],
            }),
          ),
          record_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['https://app.intercom.io/contacts/12345'],
            }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          salutation: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "A formal salutation for the person. For example, 'Mr', 'Mrs'",
              jsonSchemaExamples: ['Mr'],
            }),
          ),
          social_links: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
                  ),
                  type: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['twitter'] }),
                  ),
                  url: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({ jsonSchemaExamples: ['https://www.twitter.com/apideck-io'] }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['id', 'type', 'url'].includes(key)),
                ),
              ),
            ),
          ),
          social_security_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A unique identifier assigned by the government. This field is considered sensitive information and may be subject to special security and privacy restrictions.',
              jsonSchemaExamples: ['123456789'],
            }),
          ),
          source: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'When the employee is imported as a new hire, this field indicates what system (e.g. the name of the ATS) this employee was imported from.',
              jsonSchemaExamples: ['lever'],
            }),
          ),
          source_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Unique identifier of the employee in the system this employee was imported from (e.g. the ID in the ATS).',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['New']] }),
          ),
          tax_code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1111'] }),
          ),
          tax_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['234-32-0000'] }),
          ),
          team: Schema.optionalKey(
            Schema.NullOr(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The unique identifier of the team.',
                      jsonSchemaExamples: ['1234'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The name of the team.',
                      jsonSchemaExamples: ['Full Stack Engineers'],
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['id', 'name'].includes(key)),
                ),
              ),
            ).annotate({ description: 'The team the person is currently in.' }),
          ),
          timezone: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The time zone related to the resource. The value is a string containing a standard time zone identifier, e.g. Europe/London.',
              jsonSchemaExamples: ['Europe/London'],
            }),
          ),
          title: Schema.optionalKey(TitleSchema),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
          works_remote: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Indicates if the employee works from a remote location.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateEmployeeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisEmployeesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEmployeeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHrisEmployeesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteEmployeeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchHrisEmployeesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          birthday: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description: 'The date of birth of the person.',
              jsonSchemaExamples: ['2000-08-12'],
            }),
          ),
          company_id: Schema.optionalKey(CompanyIdSchema),
          company_name: Schema.optionalKey(CompanyNameSchema),
          compensations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                currency: Schema.optionalKey(CurrencySchema),
                effective_date: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "The date on which a change to an employee's compensation takes effect.",
                    jsonSchemaExamples: ['2020-08-12'],
                    readOnly: false,
                  }),
                ),
                flsa_status: Schema.optionalKey(
                  Schema.Literals(['exempt', 'salaried-nonexempt', 'nonexempt', 'owner']).annotate({
                    description: 'The FLSA status for this compensation.',
                    readOnly: false,
                  }),
                ),
                id: Schema.optionalKey(IdSchema),
                job_id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The ID of the job to which the compensation belongs.',
                    jsonSchemaExamples: ['12345'],
                    readOnly: true,
                  }),
                ),
                payment_unit: Schema.optionalKey(PaymentUnitSchema),
                rate: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'The amount paid per payment unit.',
                    jsonSchemaExamples: [72000],
                    readOnly: false,
                  }),
                ),
              }).annotate({
                jsonSchemaExamples: [
                  {
                    effective_date: '2021-06-11',
                    flsa_status: 'nonexempt',
                    id: '3404301363494309004',
                    job_id: '3490439050957906679',
                    payment_unit: 'hour',
                    rate: 50,
                  },
                ],
              }),
            ),
          ),
          country_of_birth: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 2, {
                  expected: 'a string of 2 characters',
                }),
              ),
            ).annotate({
              description: 'Country code according to ISO 3166-1 alpha-2.',
              jsonSchemaExamples: ['US'],
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
          deceased_on: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description: 'The date the person deceased.',
              jsonSchemaExamples: ['2000-08-12'],
            }),
          ),
          deleted: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
          ),
          department: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
              jsonSchemaExamples: ['R&D'],
              jsonSchemaDeprecated: true,
            }),
          ),
          department_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Unique identifier of the department ID this employee belongs to.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          department_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Name of the department this employee belongs to.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          description: Schema.optionalKey(DescriptionSchema),
          dietary_preference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "Indicate the employee's dietary preference.",
              jsonSchemaExamples: ['Veggie'],
            }),
          ),
          direct_reports: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'The direct reports refer to the individuals who report directly to a person in the organizational hierarchy.',
              jsonSchemaExamples: [
                ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
              ],
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The name used to display the employee, often a combination of their first and last names.',
              jsonSchemaExamples: ['Technoking'],
            }),
          ),
          division: Schema.optionalKey(DivisionSchema),
          division_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Unique identifier of the division this employee belongs to.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          employee_number: Schema.optionalKey(EmployeeNumberSchema),
          employment_end_date: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An End Date is the date that the employee ended working at the company',
              jsonSchemaExamples: ['2028-10-26'],
            }),
          ),
          employment_role: Schema.optionalKey(
            Schema.Struct({
              sub_type: Schema.optionalKey(
                Schema.NullOr(Schema.Literals(['full_time', 'part_time', 'hourly'])).annotate({
                  description: 'The work schedule of the employee.',
                }),
              ),
              type: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Literals([
                    'contractor',
                    'employee',
                    'freelance',
                    'temp',
                    'internship',
                    'other',
                  ]),
                ).annotate({
                  description:
                    'The type of employment relationship the employee has with the organization.',
                }),
              ),
            }),
          ),
          employment_start_date: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A Start Date is the date that the employee started working at the company',
              jsonSchemaExamples: ['2021-10-26'],
            }),
          ),
          employment_status: Schema.optionalKey(EmploymentStatusSchema),
          first_name: Schema.optionalKey(FirstNameSchema),
          food_allergies: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: "Indicate the employee's food allergies.",
              jsonSchemaExamples: [['No allergies']],
            }),
          ),
          gender: Schema.optionalKey(GenderSchema),
          initials: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The initials of the person, usually derived from their first, middle, and last names.',
              jsonSchemaExamples: ['EM'],
            }),
          ),
          jobs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                compensation_rate: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'The rate of pay for the employee in their current job role.',
                    jsonSchemaExamples: [72000],
                  }),
                ),
                currency: Schema.optionalKey(CurrencySchema),
                employee_id: Schema.optionalKey(IdSchema),
                end_date: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ).annotate({
                    description:
                      'The date on which the employee leaves or is expected to leave their current job role.',
                    jsonSchemaExamples: ['2020-08-12'],
                  }),
                ),
                hired_at: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ).annotate({
                    description: 'The date on which the employee was hired by the organization',
                    jsonSchemaExamples: ['2020-08-12'],
                  }),
                ),
                id: Schema.optionalKey(IdSchema),
                is_primary: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: "Indicates whether this the employee's primary job.",
                    jsonSchemaExamples: [true],
                  }),
                ),
                location: Schema.optionalKey(AddressSchema),
                payment_unit: Schema.optionalKey(PaymentUnitSchema),
                role: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The position and responsibilities of the person within the organization.',
                    jsonSchemaExamples: ['Sales'],
                  }),
                ),
                start_date: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ).annotate({
                    description:
                      'The date on which the employee starts working in their current job role.',
                    jsonSchemaExamples: ['2020-08-12'],
                  }),
                ),
                title: Schema.optionalKey(TitleSchema),
              }),
            ),
          ),
          languages: Schema.optionalKey(Schema.Array(LanguageSchema)),
          last_name: Schema.optionalKey(LastNameSchema),
          leaving_reason: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals(['dismissed', 'resigned', 'redundancy', 'other']),
            ).annotate({
              description: 'The reason because the employment ended.',
              jsonSchemaExamples: ['resigned'],
            }),
          ),
          manager: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ),
                ).annotate({
                  description: 'The email address of the manager.',
                  jsonSchemaExamples: ['elon@musk.com'],
                }),
              ),
              employment_status: Schema.optionalKey(EmploymentStatusSchema),
              first_name: Schema.optionalKey(FirstNameSchema),
              id: Schema.optionalKey(IdSchema),
              last_name: Schema.optionalKey(LastNameSchema),
              name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The name of the manager, often a combination of their first and last names.',
                  jsonSchemaExamples: ['Elon Musk'],
                }),
              ),
            }),
          ),
          marital_status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The marital status of the employee.',
              jsonSchemaExamples: ['married'],
            }),
          ),
          middle_name: Schema.optionalKey(MiddleNameSchema),
          nationalities: Schema.optionalKey(
            Schema.Array(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The nationality of the person, represented as a two-letter country code according to ISO 3166-1 alpha-2.',
                jsonSchemaExamples: ['US'],
              }),
            ),
          ),
          partner: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                birthday: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ).annotate({ jsonSchemaExamples: ['2000-08-12'] }),
                ),
                deceased_on: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ).annotate({ jsonSchemaExamples: ['2000-08-12'] }),
                ),
                first_name: Schema.optionalKey(FirstNameSchema),
                gender: Schema.optionalKey(GenderSchema),
                id: Schema.optionalKey(IdSchema),
                initials: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['EM'] }),
                ),
                last_name: Schema.optionalKey(LastNameSchema),
                middle_name: Schema.optionalKey(MiddleNameSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'birthday',
                    'deceased_on',
                    'first_name',
                    'gender',
                    'id',
                    'initials',
                    'last_name',
                    'middle_name',
                  ].includes(key),
                ),
              ),
            ),
          ),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          photo_url: Schema.optionalKey(PhotoUrlSchema),
          preferred_language: Schema.optionalKey(LanguageSchema),
          preferred_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The name the employee prefers to be addressed by, which may be different from their legal name.',
              jsonSchemaExamples: ['Elon Musk'],
            }),
          ),
          pronouns: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The preferred pronouns of the person.',
              jsonSchemaExamples: ['she,her'],
            }),
          ),
          record_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['https://app.intercom.io/contacts/12345'],
            }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          salutation: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "A formal salutation for the person. For example, 'Mr', 'Mrs'",
              jsonSchemaExamples: ['Mr'],
            }),
          ),
          social_links: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
                  ),
                  type: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['twitter'] }),
                  ),
                  url: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({ jsonSchemaExamples: ['https://www.twitter.com/apideck-io'] }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['id', 'type', 'url'].includes(key)),
                ),
              ),
            ),
          ),
          social_security_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A unique identifier assigned by the government. This field is considered sensitive information and may be subject to special security and privacy restrictions.',
              jsonSchemaExamples: ['123456789'],
            }),
          ),
          source: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'When the employee is imported as a new hire, this field indicates what system (e.g. the name of the ATS) this employee was imported from.',
              jsonSchemaExamples: ['lever'],
            }),
          ),
          source_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Unique identifier of the employee in the system this employee was imported from (e.g. the ID in the ATS).',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['New']] }),
          ),
          tax_code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1111'] }),
          ),
          tax_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['234-32-0000'] }),
          ),
          team: Schema.optionalKey(
            Schema.NullOr(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The unique identifier of the team.',
                      jsonSchemaExamples: ['1234'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The name of the team.',
                      jsonSchemaExamples: ['Full Stack Engineers'],
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['id', 'name'].includes(key)),
                ),
              ),
            ).annotate({ description: 'The team the person is currently in.' }),
          ),
          timezone: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The time zone related to the resource. The value is a string containing a standard time zone identifier, e.g. Europe/London.',
              jsonSchemaExamples: ['Europe/London'],
            }),
          ),
          title: Schema.optionalKey(TitleSchema),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
          works_remote: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Indicates if the employee works from a remote location.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateEmployeeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisJobsEmployeesEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetHrisJobsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisJobsEmployeesEmployeeIdJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.String,
          employee_id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetHrisJobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisPayrolls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          filter: Schema.optionalKey(PayrollsFilterSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPayrollsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisPayrollsEmployeesEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          filter: Schema.optionalKey(PayrollsFilterSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEmployeePayrollsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payroll_id: Schema.String,
          employee_id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEmployeePayrollResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisPayrollsPayrollId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payroll_id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPayrollResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisSchedulesEmployeesEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEmployeeSchedulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisTimeOffRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          filter: Schema.optionalKey(TimeOffRequestsFilterSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTimeOffRequestsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHrisTimeOffRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The amount of time off requested.',
              jsonSchemaExamples: [3.5],
            }),
          ),
          approval_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
              description: 'The date the request was approved',
              jsonSchemaExamples: ['2022-03-21'],
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the time off request.',
              jsonSchemaExamples: ['Enjoying some sun.'],
            }),
          ),
          employee_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the employee',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
              description: 'The end date of the time off request.',
              jsonSchemaExamples: ['2022-04-01'],
            }),
          ),
          id: Schema.optionalKey(IdSchema),
          notes: Schema.optionalKey(
            Schema.Struct({
              employee: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Relaxing on the beach for a few hours.'],
                }),
              ),
              manager: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Enjoy!'] }),
              ),
            }),
          ),
          policy_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the policy',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          request_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
              description: 'The date the request was made.',
              jsonSchemaExamples: ['2022-03-21'],
            }),
          ),
          request_type: Schema.optionalKey(
            Schema.Literals([
              'vacation',
              'sick',
              'personal',
              'jury_duty',
              'volunteer',
              'bereavement',
              'other',
            ]).annotate({ description: 'The type of request', jsonSchemaExamples: ['vacation'] }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
              description: 'The start date of the time off request.',
              jsonSchemaExamples: ['2022-04-01'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'requested',
              'approved',
              'declined',
              'cancelled',
              'deleted',
              'other',
            ]).annotate({
              description: 'The status of the time off request.',
              jsonSchemaExamples: ['approved'],
            }),
          ),
          units: Schema.optionalKey(
            Schema.Literals(['days', 'hours', 'other']).annotate({
              description:
                'The unit of time off requested. Possible values include: `hours`, `days`, or `other`.',
              jsonSchemaExamples: ['hours'],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateTimeOffRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisTimeOffRequestsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTimeOffRequestResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHrisTimeOffRequestsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteTimeOffRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchHrisTimeOffRequestsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The amount of time off requested.',
              jsonSchemaExamples: [3.5],
            }),
          ),
          approval_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
              description: 'The date the request was approved',
              jsonSchemaExamples: ['2022-03-21'],
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the time off request.',
              jsonSchemaExamples: ['Enjoying some sun.'],
            }),
          ),
          employee_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the employee',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
              description: 'The end date of the time off request.',
              jsonSchemaExamples: ['2022-04-01'],
            }),
          ),
          notes: Schema.optionalKey(
            Schema.Struct({
              employee: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Relaxing on the beach for a few hours.'],
                }),
              ),
              manager: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Enjoy!'] }),
              ),
            }),
          ),
          policy_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the policy',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          request_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
              description: 'The date the request was made.',
              jsonSchemaExamples: ['2022-03-21'],
            }),
          ),
          request_type: Schema.optionalKey(
            Schema.Literals([
              'vacation',
              'sick',
              'personal',
              'jury_duty',
              'volunteer',
              'bereavement',
              'other',
            ]).annotate({ description: 'The type of request', jsonSchemaExamples: ['vacation'] }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
              description: 'The start date of the time off request.',
              jsonSchemaExamples: ['2022-04-01'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'requested',
              'approved',
              'declined',
              'cancelled',
              'deleted',
              'other',
            ]).annotate({
              description: 'The status of the time off request.',
              jsonSchemaExamples: ['approved'],
            }),
          ),
          units: Schema.optionalKey(
            Schema.Literals(['days', 'hours', 'other']).annotate({
              description:
                'The unit of time off requested. Possible values include: `hours`, `days`, or `other`.',
              jsonSchemaExamples: ['hours'],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateTimeOffRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
