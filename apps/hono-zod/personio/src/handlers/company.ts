import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AttendanceCreateRequestSchema, AttendanceUpdateRequestSchema } from '../components'

export const companyHandler = new Hono()
  .get(
    '/company/employees',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        email: z.string().exactOptional(),
        'attributes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['first_name', 'last_name']] })
          .exactOptional(),
        updated_since: z
          .string()
          .meta({ examples: ['2022-12-24T08:15:30'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/employees',
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        employee: z
          .object({
            email: z
              .string()
              .meta({
                description:
                  'The e-mail field is required for the employee creation. Updating of this field is not currently supported.',
                examples: ['john.dou@demo.com'],
              }),
            first_name: z.string().meta({ examples: ['John'] }),
            last_name: z.string().meta({ examples: ['Dou'] }),
            preferred_name: z
              .string()
              .meta({ examples: ['John Dou'] })
              .exactOptional(),
            gender: z
              .string()
              .meta({ examples: ['male'] })
              .exactOptional(),
            position: z
              .string()
              .meta({ examples: ['developer'] })
              .exactOptional(),
            subcompany: z
              .string()
              .meta({
                description:
                  'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                examples: ['ACME'],
              })
              .exactOptional(),
            department: z
              .string()
              .meta({
                description:
                  'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                examples: ['IT'],
              })
              .exactOptional(),
            office: z
              .string()
              .meta({
                description:
                  'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                examples: ['Madrid'],
              })
              .exactOptional(),
            hire_date: z.iso
              .date()
              .regex(/^\d{4}-\d{2}-\d{2}$/)
              .meta({
                description:
                  'Employee hire date. Format: "yyyy-mm-dd". If `status` is not provided, it will be set to `active` if the hire date is in the past, or to `onboarding` if it\'s in the future.',
                examples: ['2020-01-31'],
              })
              .exactOptional(),
            weekly_working_hours: z
              .number()
              .meta({ examples: [40] })
              .exactOptional(),
            status: z
              .string()
              .meta({
                description:
                  'Status of the employee. Overrides the status determined based on the value of `hire_date`.',
                examples: ['active'],
              })
              .exactOptional(),
            supervisor_id: z
              .number()
              .meta({
                description:
                  'Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee, otherwise an error will be returned. If not present, no supervisor will be assigned.',
                examples: [5],
              })
              .exactOptional(),
            custom_attributes: z
              .object({
                'dynamic_{{ field uid }}': z
                  .string()
                  .meta({
                    description: 'Dynamic field, represented by unique id.',
                    examples: ['German'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        'employee[email]': z.string().meta({ description: 'Employee email' }),
        'employee[first_name]': z.string().meta({ description: 'Employee first name' }),
        'employee[last_name]': z.string().meta({ description: 'Employee last name' }),
        'employee[preferred_name]': z
          .string()
          .meta({ description: 'Employee preferred name' })
          .exactOptional(),
        'employee[gender]': z
          .enum(['male', 'female', 'diverse'])
          .meta({ description: 'Employee gender' })
          .exactOptional(),
        'employee[position]': z.string().meta({ description: 'Employee position' }).exactOptional(),
        'employee[department]': z
          .string()
          .meta({ description: 'Employee department' })
          .exactOptional(),
        'employee[hire_date]': z.iso
          .date()
          .regex(/^\d{4}-\d{2}-\d{2}$/)
          .meta({ description: 'Employee hire date. Format: yyyy-mm-dd', examples: ['2020-01-31'] })
          .exactOptional(),
        'employee[weekly_working_hours]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Employee weekly working hours' })
          .exactOptional(),
        'employee[supervisor_id]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description:
              'Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee, otherwise an error will be returned. If not present, no supervisor will be assigned.',
          })
          .exactOptional(),
        'employee[status]': z
          .enum(['onboarding', 'active', 'leave', 'inactive'])
          .meta({ description: 'Employee status' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/:employee_id',
    sValidator(
      'param',
      z.object({
        employee_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/company/employees/:employee_id',
    sValidator(
      'param',
      z.object({
        employee_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        employee: z
          .object({
            first_name: z
              .string()
              .meta({ examples: ['John'] })
              .exactOptional(),
            last_name: z
              .string()
              .meta({ examples: ['Dou'] })
              .exactOptional(),
            preferred_name: z
              .string()
              .meta({ examples: ['John Dou'] })
              .exactOptional(),
            gender: z
              .string()
              .meta({ examples: ['male'] })
              .exactOptional(),
            position: z
              .string()
              .meta({ examples: ['developer'] })
              .exactOptional(),
            subcompany: z
              .string()
              .meta({
                description:
                  'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                examples: ['ACME'],
              })
              .exactOptional(),
            department: z
              .string()
              .meta({
                description:
                  'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                examples: ['IT'],
              })
              .exactOptional(),
            office: z
              .string()
              .meta({
                description:
                  'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                examples: ['Madrid'],
              })
              .exactOptional(),
            hire_date: z.iso
              .date()
              .regex(/^\d{4}-\d{2}-\d{2}$/)
              .meta({
                description:
                  'Employee hire date. Format: "yyyy-mm-dd". Update of the `hire_date` will not update employee status on its own (for that you\'ll need to update the `status` field)',
                examples: ['2020-01-31'],
              })
              .exactOptional(),
            weekly_working_hours: z
              .number()
              .meta({ examples: [40] })
              .exactOptional(),
            status: z
              .string()
              .meta({ description: 'Status of the employee.', examples: ['active'] })
              .exactOptional(),
            supervisor_id: z
              .number()
              .meta({
                description:
                  "Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee and not the same as the one of the employee being updated, otherwise an error will be returned. If sent as null, will unset the employee's supervisor.",
                examples: [5],
              })
              .exactOptional(),
            custom_attributes: z
              .object({
                'dynamic_{{ field uid }}': z
                  .string()
                  .meta({
                    description: 'Dynamic field, represented by unique id.',
                    examples: ['German'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        'employee[first_name]': z
          .string()
          .meta({ description: 'Employee first name' })
          .exactOptional(),
        'employee[last_name]': z
          .string()
          .meta({ description: 'Employee last name' })
          .exactOptional(),
        'employee[preferred_name]': z
          .string()
          .meta({ description: 'Employee preferred name' })
          .exactOptional(),
        'employee[gender]': z
          .enum(['male', 'female', 'diverse'])
          .meta({ description: 'Employee gender' })
          .exactOptional(),
        'employee[position]': z.string().meta({ description: 'Employee position' }).exactOptional(),
        'employee[department]': z
          .string()
          .meta({ description: 'Employee department' })
          .exactOptional(),
        'employee[hire_date]': z.iso
          .date()
          .regex(/^\d{4}-\d{2}-\d{2}$/)
          .meta({ description: 'Employee hire date. Format: yyyy-mm-dd', examples: ['2020-01-31'] })
          .exactOptional(),
        'employee[weekly_working_hours]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Employee weekly working hours' })
          .exactOptional(),
        'employee[supervisor_id]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description:
              "Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee and not the same as the one of the employee being updated, otherwise an error will be returned. If sent as null, will unset the employee's supervisor.",
          })
          .exactOptional(),
        'employee[status]': z
          .enum(['onboarding', 'active', 'leave', 'inactive'])
          .meta({ description: 'Employee status' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/:employee_id/absences/balance',
    sValidator(
      'param',
      z.object({
        employee_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/custom-attributes',
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/attributes',
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/:employee_id/profile-picture/:width',
    sValidator(
      'param',
      z.object({
        employee_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        width: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/attendances',
    sValidator(
      'query',
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        updated_from: z.string().exactOptional(),
        updated_to: z.string().exactOptional(),
        includePending: z.stringbool().exactOptional(),
        'employees[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({ examples: ['?employees[]=1&employees[]=2'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(200)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/attendances',
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', AttendanceCreateRequestSchema),
    sValidator(
      'form',
      z.object({
        'attendances[][employee]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Employee identifier' }),
        'attendances[][date]': z.iso
          .date()
          .meta({ description: 'Attendance date. Format: yyyy-mm-dd', examples: ['2020-01-31'] }),
        'attendances[][start_time]': z
          .string()
          .regex(/^\d\d:\d\d$/)
          .meta({ description: 'Start time. Format: hh:mm', examples: ['08:00'] }),
        'attendances[][end_time]': z
          .string()
          .regex(/^\d\d:\d\d$/)
          .nullable()
          .meta({ description: 'End time. Format: hh:mm', examples: ['12:00'] })
          .exactOptional(),
        'attendances[]break': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .meta({ description: 'Break in minutes' }),
        'attendances[][comment]': z
          .string()
          .nullable()
          .meta({ description: 'Optional comment' })
          .exactOptional(),
        skip_approval: z
          .stringbool()
          .meta({
            description:
              'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
          })
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The ID of the project', examples: [5] }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/company/attendances/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ skip_approval: z.stringbool().default(true).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/company/attendances/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', AttendanceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/attendances/projects',
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/attendances/projects',
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ examples: ['A project name'] }),
        active: z
          .boolean()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/company/attendances/projects/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/company/attendances/projects/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ examples: ['A project name'] })
          .exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Marks the availability of the project', examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/time-off-types',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(200)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/time-offs',
    sValidator(
      'query',
      z.object({
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
        updated_from: z.iso.date().exactOptional(),
        updated_to: z.iso.date().exactOptional(),
        'employees[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(200)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/time-offs',
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        employee_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Employee identifier' }),
        time_off_type_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Time-off type identifier' }),
        start_date: z.iso
          .date()
          .meta({
            description: 'Absence start date. Format: yyyy-mm-dd',
            examples: ['2020-01-31'],
          }),
        end_date: z.iso
          .date()
          .meta({ description: 'Absence end date. Format: yyyy-mm-dd', examples: ['2020-01-31'] }),
        half_day_start: z
          .stringbool()
          .meta({ description: 'Whether the start date is a half-day off.', examples: [false] }),
        half_day_end: z
          .stringbool()
          .meta({ description: 'Whether the end date is a half-day off.', examples: [false] }),
        comment: z
          .string()
          .meta({ description: 'Optional comment', examples: ['Some Comment'] })
          .exactOptional(),
        skip_approval: z
          .stringbool()
          .meta({
            description:
              'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
            examples: [false],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/time-offs/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/company/time-offs/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/absence-periods',
    sValidator(
      'query',
      z.object({
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
        updated_from: z.iso.datetime({ offset: true }).exactOptional(),
        updated_to: z.iso.datetime({ offset: true }).exactOptional(),
        'employees[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        'absence_types[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'absence_periods[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(200)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/absence-periods',
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        employee_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Employee identifier', examples: [10735] }),
        time_off_type_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Time-off type identifier', examples: [10735] }),
        start_date: z.iso
          .date()
          .meta({
            description: 'Absence start date. Format: yyyy-mm-dd',
            examples: ['2020-01-31'],
          }),
        end_date: z.iso
          .date()
          .meta({ description: 'Absence end date. Format: yyyy-mm-dd', examples: ['2020-01-31'] }),
        start_time: z.iso
          .date()
          .meta({
            description:
              'Absence start time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
            examples: ['03:00'],
          })
          .exactOptional(),
        end_time: z.iso
          .date()
          .meta({
            description:
              'Absence end time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
            examples: ['15:00'],
          })
          .exactOptional(),
        half_day_start: z
          .stringbool()
          .meta({
            description:
              'Whether the start date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
            examples: [false],
          })
          .exactOptional(),
        half_day_end: z
          .stringbool()
          .meta({
            description:
              'Whether the end date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
            examples: [false],
          })
          .exactOptional(),
        comment: z
          .string()
          .meta({ description: 'Optional comment', examples: ['Some Comment'] })
          .exactOptional(),
        skip_approval: z
          .stringbool()
          .meta({
            description:
              'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
            examples: [false],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/company/absence-periods/:id',
    sValidator(
      'param',
      z.object({ id: z.uuid().meta({ examples: ['61fe126b-a7b3-449a-b5ee-3865a6fcc546'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/document-categories',
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/documents',
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        title: z
          .string()
          .meta({ description: 'Title of the document. Maximum length is 255 characters.' }),
        comment: z
          .string()
          .meta({ description: 'Optional comment that can be added to the uploaded document.' })
          .exactOptional(),
        employee_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Employee identifier' }),
        category_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Document Category identifier' }),
        date: z.iso
          .date()
          .meta({
            description:
              'Optional date can be added to the uploaded document. Must follow the format: Y-m-d',
          })
          .exactOptional(),
        file: z
          .file()
          .meta({
            description:
              'The document that shall be uploaded to an employees profile. Maximum file size is 30MB.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/custom-reports/reports',
    sValidator(
      'query',
      z.object({
        report_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/custom-reports/reports/:report_id',
    sValidator('param', z.object({ report_id: z.string() })),
    sValidator(
      'query',
      z.object({
        locale: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/custom-reports/columns',
    sValidator(
      'query',
      z.object({
        columns: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        locale: z.string().exactOptional(),
        report_id: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-personio-partner-id': z.string().exactOptional(),
        'x-personio-app-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
