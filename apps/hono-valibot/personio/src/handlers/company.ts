import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AttendanceCreateRequestSchema, AttendanceUpdateRequestSchema } from '../components'

export const companyHandler = new Hono()
  .get(
    '/company/employees',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ examples: [0], default: 0 }),
        ),
        email: v.optional(v.string()),
        'attributes[]': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['first_name', 'last_name']] }),
          ),
        ),
        updated_since: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2022-12-24T08:15:30'] })),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/employees',
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          employee: v.object({
            email: v.pipe(
              v.string(),
              v.description(
                'The e-mail field is required for the employee creation. Updating of this field is not currently supported.',
              ),
              v.metadata({ examples: ['john.dou@demo.com'] }),
            ),
            first_name: v.pipe(v.string(), v.metadata({ examples: ['John'] })),
            last_name: v.pipe(v.string(), v.metadata({ examples: ['Dou'] })),
            preferred_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['John Dou'] }))),
            gender: v.optional(v.pipe(v.string(), v.metadata({ examples: ['male'] }))),
            position: v.optional(v.pipe(v.string(), v.metadata({ examples: ['developer'] }))),
            subcompany: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                ),
                v.metadata({ examples: ['ACME'] }),
              ),
            ),
            department: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                ),
                v.metadata({ examples: ['IT'] }),
              ),
            ),
            office: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                ),
                v.metadata({ examples: ['Madrid'] }),
              ),
            ),
            hire_date: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                  v.regex(/^\d{4}-\d{2}-\d{2}$/),
                ),
                v.description(
                  'Employee hire date. Format: "yyyy-mm-dd". If `status` is not provided, it will be set to `active` if the hire date is in the past, or to `onboarding` if it\'s in the future.',
                ),
                v.metadata({ examples: ['2020-01-31'] }),
              ),
            ),
            weekly_working_hours: v.optional(v.pipe(v.number(), v.metadata({ examples: [40] }))),
            status: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Status of the employee. Overrides the status determined based on the value of `hire_date`.',
                ),
                v.metadata({ examples: ['active'] }),
              ),
            ),
            supervisor_id: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee, otherwise an error will be returned. If not present, no supervisor will be assigned.',
                ),
                v.metadata({ examples: [5] }),
              ),
            ),
            custom_attributes: v.optional(
              v.partial(
                v.object({
                  'dynamic_{{ field uid }}': v.pipe(
                    v.string(),
                    v.description('Dynamic field, represented by unique id.'),
                    v.metadata({ examples: ['German'] }),
                  ),
                }),
              ),
            ),
          }),
        }),
      ),
    ),
    sValidator(
      'form',
      v.object({
        'employee[email]': v.pipe(v.string(), v.description('Employee email')),
        'employee[first_name]': v.pipe(v.string(), v.description('Employee first name')),
        'employee[last_name]': v.pipe(v.string(), v.description('Employee last name')),
        'employee[preferred_name]': v.optional(
          v.pipe(v.string(), v.description('Employee preferred name')),
        ),
        'employee[gender]': v.optional(
          v.pipe(v.picklist(['male', 'female', 'diverse']), v.description('Employee gender')),
        ),
        'employee[position]': v.optional(v.pipe(v.string(), v.description('Employee position'))),
        'employee[department]': v.optional(
          v.pipe(v.string(), v.description('Employee department')),
        ),
        'employee[hire_date]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              v.regex(/^\d{4}-\d{2}-\d{2}$/),
            ),
            v.description('Employee hire date. Format: yyyy-mm-dd'),
            v.metadata({ examples: ['2020-01-31'] }),
          ),
        ),
        'employee[weekly_working_hours]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Employee weekly working hours'),
          ),
        ),
        'employee[supervisor_id]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description(
              'Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee, otherwise an error will be returned. If not present, no supervisor will be assigned.',
            ),
          ),
        ),
        'employee[status]': v.optional(
          v.pipe(
            v.picklist(['onboarding', 'active', 'leave', 'inactive']),
            v.description('Employee status'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/:employee_id',
    sValidator(
      'param',
      v.object({
        employee_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/company/employees/:employee_id',
    sValidator(
      'param',
      v.object({
        employee_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          employee: v.partial(
            v.object({
              first_name: v.pipe(v.string(), v.metadata({ examples: ['John'] })),
              last_name: v.pipe(v.string(), v.metadata({ examples: ['Dou'] })),
              preferred_name: v.pipe(v.string(), v.metadata({ examples: ['John Dou'] })),
              gender: v.pipe(v.string(), v.metadata({ examples: ['male'] })),
              position: v.pipe(v.string(), v.metadata({ examples: ['developer'] })),
              subcompany: v.pipe(
                v.string(),
                v.description(
                  'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                ),
                v.metadata({ examples: ['ACME'] }),
              ),
              department: v.pipe(
                v.string(),
                v.description(
                  'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                ),
                v.metadata({ examples: ['IT'] }),
              ),
              office: v.pipe(
                v.string(),
                v.description(
                  'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                ),
                v.metadata({ examples: ['Madrid'] }),
              ),
              hire_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                  v.regex(/^\d{4}-\d{2}-\d{2}$/),
                ),
                v.description(
                  'Employee hire date. Format: "yyyy-mm-dd". Update of the `hire_date` will not update employee status on its own (for that you\'ll need to update the `status` field)',
                ),
                v.metadata({ examples: ['2020-01-31'] }),
              ),
              weekly_working_hours: v.pipe(v.number(), v.metadata({ examples: [40] })),
              status: v.pipe(
                v.string(),
                v.description('Status of the employee.'),
                v.metadata({ examples: ['active'] }),
              ),
              supervisor_id: v.pipe(
                v.number(),
                v.description(
                  "Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee and not the same as the one of the employee being updated, otherwise an error will be returned. If sent as null, will unset the employee's supervisor.",
                ),
                v.metadata({ examples: [5] }),
              ),
              custom_attributes: v.partial(
                v.object({
                  'dynamic_{{ field uid }}': v.pipe(
                    v.string(),
                    v.description('Dynamic field, represented by unique id.'),
                    v.metadata({ examples: ['German'] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          'employee[first_name]': v.pipe(v.string(), v.description('Employee first name')),
          'employee[last_name]': v.pipe(v.string(), v.description('Employee last name')),
          'employee[preferred_name]': v.pipe(v.string(), v.description('Employee preferred name')),
          'employee[gender]': v.pipe(
            v.picklist(['male', 'female', 'diverse']),
            v.description('Employee gender'),
          ),
          'employee[position]': v.pipe(v.string(), v.description('Employee position')),
          'employee[department]': v.pipe(v.string(), v.description('Employee department')),
          'employee[hire_date]': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              v.regex(/^\d{4}-\d{2}-\d{2}$/),
            ),
            v.description('Employee hire date. Format: yyyy-mm-dd'),
            v.metadata({ examples: ['2020-01-31'] }),
          ),
          'employee[weekly_working_hours]': v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Employee weekly working hours'),
          ),
          'employee[supervisor_id]': v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description(
              "Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee and not the same as the one of the employee being updated, otherwise an error will be returned. If sent as null, will unset the employee's supervisor.",
            ),
          ),
          'employee[status]': v.pipe(
            v.picklist(['onboarding', 'active', 'leave', 'inactive']),
            v.description('Employee status'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/:employee_id/absences/balance',
    sValidator(
      'param',
      v.object({
        employee_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/custom-attributes',
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/attributes',
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/:employee_id/profile-picture/:width',
    sValidator(
      'param',
      v.object({
        employee_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        width: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/attendances',
    sValidator(
      'query',
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        updated_from: v.optional(v.string()),
        updated_to: v.optional(v.string()),
        includePending: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'employees[]': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            v.metadata({ examples: ['?employees[]=1&employees[]=2'] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/attendances',
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    sValidator('json', AttendanceCreateRequestSchema),
    sValidator(
      'form',
      v.object({
        'attendances[][employee]': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Employee identifier'),
        ),
        'attendances[][date]': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Attendance date. Format: yyyy-mm-dd'),
          v.metadata({ examples: ['2020-01-31'] }),
        ),
        'attendances[][start_time]': v.pipe(
          v.pipe(v.string(), v.regex(/^\d\d:\d\d$/)),
          v.description('Start time. Format: hh:mm'),
          v.metadata({ examples: ['08:00'] }),
        ),
        'attendances[][end_time]': v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^\d\d:\d\d$/))),
            v.description('End time. Format: hh:mm'),
            v.metadata({ examples: ['12:00'] }),
          ),
        ),
        'attendances[]break': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          v.description('Break in minutes'),
        ),
        'attendances[][comment]': v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional comment')),
        ),
        skip_approval: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
            ),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('The ID of the project'),
            v.metadata({ examples: [5] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/company/attendances/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        skip_approval: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/company/attendances/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    sValidator('json', AttendanceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/attendances/projects',
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/attendances/projects',
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    sValidator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['A project name'] })),
        active: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [true] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/company/attendances/projects/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/company/attendances/projects/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['A project name'] })),
          active: v.pipe(
            v.boolean(),
            v.description('Marks the availability of the project'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/time-off-types',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/time-offs',
    sValidator(
      'query',
      v.object({
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'employees[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/time-offs',
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    sValidator(
      'form',
      v.object({
        employee_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Employee identifier'),
        ),
        time_off_type_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Time-off type identifier'),
        ),
        start_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Absence start date. Format: yyyy-mm-dd'),
          v.metadata({ examples: ['2020-01-31'] }),
        ),
        end_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Absence end date. Format: yyyy-mm-dd'),
          v.metadata({ examples: ['2020-01-31'] }),
        ),
        half_day_start: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether the start date is a half-day off.'),
          v.metadata({ examples: [false] }),
        ),
        half_day_end: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether the end date is a half-day off.'),
          v.metadata({ examples: [false] }),
        ),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional comment'),
            v.metadata({ examples: ['Some Comment'] }),
          ),
        ),
        skip_approval: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/time-offs/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/company/time-offs/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/absence-periods',
    sValidator(
      'query',
      v.object({
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updated_to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'employees[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        'absence_types[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'absence_periods[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/absence-periods',
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    sValidator(
      'form',
      v.object({
        employee_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Employee identifier'),
          v.metadata({ examples: [10735] }),
        ),
        time_off_type_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Time-off type identifier'),
          v.metadata({ examples: [10735] }),
        ),
        start_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Absence start date. Format: yyyy-mm-dd'),
          v.metadata({ examples: ['2020-01-31'] }),
        ),
        end_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Absence end date. Format: yyyy-mm-dd'),
          v.metadata({ examples: ['2020-01-31'] }),
        ),
        start_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'Absence start time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
            ),
            v.metadata({ examples: ['03:00'] }),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'Absence end time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
            ),
            v.metadata({ examples: ['15:00'] }),
          ),
        ),
        half_day_start: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether the start date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        half_day_end: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether the end date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional comment'),
            v.metadata({ examples: ['Some Comment'] }),
          ),
        ),
        skip_approval: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/company/absence-periods/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['61fe126b-a7b3-449a-b5ee-3865a6fcc546'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/document-categories',
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/documents',
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    sValidator(
      'form',
      v.object({
        title: v.pipe(
          v.string(),
          v.description('Title of the document. Maximum length is 255 characters.'),
        ),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional comment that can be added to the uploaded document.'),
          ),
        ),
        employee_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Employee identifier'),
        ),
        category_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Document Category identifier'),
        ),
        date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'Optional date can be added to the uploaded document. Must follow the format: Y-m-d',
            ),
          ),
        ),
        file: v.pipe(
          v.file(),
          v.description(
            'The document that shall be uploaded to an employees profile. Maximum file size is 30MB.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/custom-reports/reports',
    sValidator(
      'query',
      v.partial(
        v.object({
          report_ids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          status: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/custom-reports/reports/:report_id',
    sValidator('param', v.object({ report_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/custom-reports/columns',
    sValidator(
      'query',
      v.partial(
        v.object({
          columns: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          locale: v.string(),
          report_id: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
