import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AttendanceCreateRequestSchema, AttendanceUpdateRequestSchema } from '../components'

export const companyHandler = new Hono()
  .get(
    '/company/employees',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        email: Type.Optional(Type.String()),
        'attributes[]': Type.Optional(
          Type.Array(Type.String(), { examples: [['first_name', 'last_name']] }),
        ),
        updated_since: Type.Optional(Type.String({ examples: ['2022-12-24T08:15:30'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/employees',
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        employee: Type.Optional(
          Type.Object({
            email: Type.String({
              description:
                'The e-mail field is required for the employee creation. Updating of this field is not currently supported.',
              examples: ['john.dou@demo.com'],
            }),
            first_name: Type.String({ examples: ['John'] }),
            last_name: Type.String({ examples: ['Dou'] }),
            preferred_name: Type.Optional(Type.String({ examples: ['John Dou'] })),
            gender: Type.Optional(Type.String({ examples: ['male'] })),
            position: Type.Optional(Type.String({ examples: ['developer'] })),
            subcompany: Type.Optional(
              Type.String({
                description:
                  'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                examples: ['ACME'],
              }),
            ),
            department: Type.Optional(
              Type.String({
                description:
                  'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                examples: ['IT'],
              }),
            ),
            office: Type.Optional(
              Type.String({
                description:
                  'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                examples: ['Madrid'],
              }),
            ),
            hire_date: Type.Optional(
              Type.String({
                format: 'date',
                pattern: '^\\d{4}-\\d{2}-\\d{2}$',
                description:
                  'Employee hire date. Format: "yyyy-mm-dd". If `status` is not provided, it will be set to `active` if the hire date is in the past, or to `onboarding` if it\'s in the future.',
                examples: ['2020-01-31'],
              }),
            ),
            weekly_working_hours: Type.Optional(Type.Number({ examples: [40] })),
            status: Type.Optional(
              Type.String({
                description:
                  'Status of the employee. Overrides the status determined based on the value of `hire_date`.',
                examples: ['active'],
              }),
            ),
            supervisor_id: Type.Optional(
              Type.Number({
                description:
                  'Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee, otherwise an error will be returned. If not present, no supervisor will be assigned.',
                examples: [5],
              }),
            ),
            custom_attributes: Type.Optional(
              Type.Object({
                'dynamic_{{ field uid }}': Type.Optional(
                  Type.String({
                    description: 'Dynamic field, represented by unique id.',
                    examples: ['German'],
                  }),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        'employee[email]': Type.String({ description: 'Employee email' }),
        'employee[first_name]': Type.String({ description: 'Employee first name' }),
        'employee[last_name]': Type.String({ description: 'Employee last name' }),
        'employee[preferred_name]': Type.Optional(
          Type.String({ description: 'Employee preferred name' }),
        ),
        'employee[gender]': Type.Optional(
          Type.Union([Type.Literal('male'), Type.Literal('female'), Type.Literal('diverse')], {
            description: 'Employee gender',
          }),
        ),
        'employee[position]': Type.Optional(Type.String({ description: 'Employee position' })),
        'employee[department]': Type.Optional(Type.String({ description: 'Employee department' })),
        'employee[hire_date]': Type.Optional(
          Type.String({
            format: 'date',
            pattern: '^\\d{4}-\\d{2}-\\d{2}$',
            description: 'Employee hire date. Format: yyyy-mm-dd',
            examples: ['2020-01-31'],
          }),
        ),
        'employee[weekly_working_hours]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'employee[supervisor_id]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'employee[status]': Type.Optional(
          Type.Union(
            [
              Type.Literal('onboarding'),
              Type.Literal('active'),
              Type.Literal('leave'),
              Type.Literal('inactive'),
            ],
            { description: 'Employee status' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/:employee_id',
    tbValidator(
      'param',
      Type.Object({
        employee_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/company/employees/:employee_id',
    tbValidator(
      'param',
      Type.Object({
        employee_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        employee: Type.Optional(
          Type.Object({
            first_name: Type.Optional(Type.String({ examples: ['John'] })),
            last_name: Type.Optional(Type.String({ examples: ['Dou'] })),
            preferred_name: Type.Optional(Type.String({ examples: ['John Dou'] })),
            gender: Type.Optional(Type.String({ examples: ['male'] })),
            position: Type.Optional(Type.String({ examples: ['developer'] })),
            subcompany: Type.Optional(
              Type.String({
                description:
                  'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                examples: ['ACME'],
              }),
            ),
            department: Type.Optional(
              Type.String({
                description:
                  'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                examples: ['IT'],
              }),
            ),
            office: Type.Optional(
              Type.String({
                description:
                  'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                examples: ['Madrid'],
              }),
            ),
            hire_date: Type.Optional(
              Type.String({
                format: 'date',
                pattern: '^\\d{4}-\\d{2}-\\d{2}$',
                description:
                  'Employee hire date. Format: "yyyy-mm-dd". Update of the `hire_date` will not update employee status on its own (for that you\'ll need to update the `status` field)',
                examples: ['2020-01-31'],
              }),
            ),
            weekly_working_hours: Type.Optional(Type.Number({ examples: [40] })),
            status: Type.Optional(
              Type.String({ description: 'Status of the employee.', examples: ['active'] }),
            ),
            supervisor_id: Type.Optional(
              Type.Number({
                description:
                  "Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee and not the same as the one of the employee being updated, otherwise an error will be returned. If sent as null, will unset the employee's supervisor.",
                examples: [5],
              }),
            ),
            custom_attributes: Type.Optional(
              Type.Object({
                'dynamic_{{ field uid }}': Type.Optional(
                  Type.String({
                    description: 'Dynamic field, represented by unique id.',
                    examples: ['German'],
                  }),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        'employee[first_name]': Type.Optional(Type.String({ description: 'Employee first name' })),
        'employee[last_name]': Type.Optional(Type.String({ description: 'Employee last name' })),
        'employee[preferred_name]': Type.Optional(
          Type.String({ description: 'Employee preferred name' }),
        ),
        'employee[gender]': Type.Optional(
          Type.Union([Type.Literal('male'), Type.Literal('female'), Type.Literal('diverse')], {
            description: 'Employee gender',
          }),
        ),
        'employee[position]': Type.Optional(Type.String({ description: 'Employee position' })),
        'employee[department]': Type.Optional(Type.String({ description: 'Employee department' })),
        'employee[hire_date]': Type.Optional(
          Type.String({
            format: 'date',
            pattern: '^\\d{4}-\\d{2}-\\d{2}$',
            description: 'Employee hire date. Format: yyyy-mm-dd',
            examples: ['2020-01-31'],
          }),
        ),
        'employee[weekly_working_hours]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'employee[supervisor_id]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'employee[status]': Type.Optional(
          Type.Union(
            [
              Type.Literal('onboarding'),
              Type.Literal('active'),
              Type.Literal('leave'),
              Type.Literal('inactive'),
            ],
            { description: 'Employee status' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/:employee_id/absences/balance',
    tbValidator(
      'param',
      Type.Object({
        employee_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/custom-attributes',
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/attributes',
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/:employee_id/profile-picture/:width',
    tbValidator(
      'param',
      Type.Object({
        employee_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        width: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/attendances',
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.String({ format: 'date' }),
        end_date: Type.String({ format: 'date' }),
        updated_from: Type.Optional(Type.String()),
        updated_to: Type.Optional(Type.String()),
        includePending: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'employees[]': Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { examples: ['?employees[]=1&employees[]=2'] },
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/attendances',
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AttendanceCreateRequestSchema),
    tbValidator(
      'form',
      Type.Object({
        'attendances[][employee]': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'attendances[][date]': Type.String({
          format: 'date',
          description: 'Attendance date. Format: yyyy-mm-dd',
          examples: ['2020-01-31'],
        }),
        'attendances[][start_time]': Type.String({
          pattern: '^\\d\\d:\\d\\d$',
          description: 'Start time. Format: hh:mm',
          examples: ['08:00'],
        }),
        'attendances[][end_time]': Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^\\d\\d:\\d\\d$',
              description: 'End time. Format: hh:mm',
              examples: ['12:00'],
            }),
            Type.Null(),
          ]),
        ),
        'attendances[]break': Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 0,
            () => 'must be >= 0',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'attendances[][comment]': Type.Optional(
          Type.Union([Type.String({ description: 'Optional comment' }), Type.Null()]),
        ),
        skip_approval: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        project_id: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/company/attendances/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        skip_approval: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/company/attendances/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AttendanceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/attendances/projects',
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/attendances/projects',
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ examples: ['A project name'] }),
        active: Type.Optional(Type.Boolean({ examples: [true], default: false })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/company/attendances/projects/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/company/attendances/projects/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ examples: ['A project name'] })),
        active: Type.Optional(
          Type.Boolean({ description: 'Marks the availability of the project', examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/time-off-types',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/time-offs',
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(Type.String({ format: 'date' })),
        end_date: Type.Optional(Type.String({ format: 'date' })),
        updated_from: Type.Optional(Type.String({ format: 'date' })),
        updated_to: Type.Optional(Type.String({ format: 'date' })),
        'employees[]': Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/time-offs',
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        employee_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        time_off_type_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        start_date: Type.String({
          format: 'date',
          description: 'Absence start date. Format: yyyy-mm-dd',
          examples: ['2020-01-31'],
        }),
        end_date: Type.String({
          format: 'date',
          description: 'Absence end date. Format: yyyy-mm-dd',
          examples: ['2020-01-31'],
        }),
        half_day_start: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        half_day_end: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        comment: Type.Optional(
          Type.String({ description: 'Optional comment', examples: ['Some Comment'] }),
        ),
        skip_approval: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/time-offs/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/company/time-offs/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/absence-periods',
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(Type.String({ format: 'date' })),
        end_date: Type.Optional(Type.String({ format: 'date' })),
        updated_from: Type.Optional(Type.String({ format: 'date-time' })),
        updated_to: Type.Optional(Type.String({ format: 'date-time' })),
        'employees[]': Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        'absence_types[]': Type.Optional(Type.Array(Type.String())),
        'absence_periods[]': Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/absence-periods',
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        employee_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        time_off_type_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        start_date: Type.String({
          format: 'date',
          description: 'Absence start date. Format: yyyy-mm-dd',
          examples: ['2020-01-31'],
        }),
        end_date: Type.String({
          format: 'date',
          description: 'Absence end date. Format: yyyy-mm-dd',
          examples: ['2020-01-31'],
        }),
        start_time: Type.Optional(
          Type.String({
            format: 'date',
            description:
              'Absence start time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
            examples: ['03:00'],
          }),
        ),
        end_time: Type.Optional(
          Type.String({
            format: 'date',
            description:
              'Absence end time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
            examples: ['15:00'],
          }),
        ),
        half_day_start: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        half_day_end: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        comment: Type.Optional(
          Type.String({ description: 'Optional comment', examples: ['Some Comment'] }),
        ),
        skip_approval: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/company/absence-periods/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', examples: ['61fe126b-a7b3-449a-b5ee-3865a6fcc546'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/document-categories',
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/documents',
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        title: Type.String({
          description: 'Title of the document. Maximum length is 255 characters.',
        }),
        comment: Type.Optional(
          Type.String({
            description: 'Optional comment that can be added to the uploaded document.',
          }),
        ),
        employee_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        category_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        date: Type.Optional(
          Type.String({
            format: 'date',
            description:
              'Optional date can be added to the uploaded document. Must follow the format: Y-m-d',
          }),
        ),
        file: Type.String({
          description:
            'The document that shall be uploaded to an employees profile. Maximum file size is 30MB.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/custom-reports/reports',
    tbValidator(
      'query',
      Type.Object({
        report_ids: Type.Optional(Type.Array(Type.String())),
        status: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/custom-reports/reports/:report_id',
    tbValidator('param', Type.Object({ report_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        locale: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/custom-reports/columns',
    tbValidator(
      'query',
      Type.Object({
        columns: Type.Optional(Type.Array(Type.String())),
        locale: Type.Optional(Type.String()),
        report_id: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-personio-partner-id': Type.Optional(Type.String()),
        'x-personio-app-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
