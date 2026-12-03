import { t, type UnwrapSchema } from 'elysia'

export const ScheduleModel = {
  getScheduleByIdParams: t.Object({ 'schedule-id': t.String({ format: 'uuid' }) }),
  getScheduleByIdResponse200: t.Object(
    {
      id: t.String({ format: 'uuid', description: 'The unique ID of the schedule.' }),
      timetable: t.Union(
        [
          t.Object({
            'per-hour': t.Integer({
              format: 'integer',
              maximum: 9007199254740991,
              description:
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
            }),
            'hours-of-day': t.Array(
              t.Integer({
                format: 'integer',
                maximum: 9007199254740991,
                description: 'Hour in a day in UTC, value must be between 0 and 24',
              }),
              { description: 'Hours in a day in which the schedule triggers.' },
            ),
            'days-of-week': t.Array(
              t.UnionEnum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'], {
                description: 'Day in a week, in three letters format',
                default: undefined,
              }),
              { description: 'Days in a week in which the schedule triggers.' },
            ),
            'days-of-month': t.Optional(
              t.Array(
                t.Integer({
                  format: 'integer',
                  maximum: 9007199254740991,
                  description: 'Day in a month, between 1 and 31.',
                }),
                {
                  description:
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                },
              ),
            ),
            months: t.Optional(
              t.Array(
                t.UnionEnum(
                  [
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ],
                  { description: 'Month, in three letters format.', default: undefined },
                ),
                { description: 'Months in which the schedule triggers.' },
              ),
            ),
          }),
          t.Object({
            'per-hour': t.Integer({
              format: 'integer',
              maximum: 9007199254740991,
              description:
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
            }),
            'hours-of-day': t.Array(
              t.Integer({
                format: 'integer',
                maximum: 9007199254740991,
                description: 'Hour in a day in UTC, value must be between 0 and 24',
              }),
              { description: 'Hours in a day in which the schedule triggers.' },
            ),
            'days-of-month': t.Array(
              t.Integer({
                format: 'integer',
                maximum: 9007199254740991,
                description: 'Day in a month, between 1 and 31.',
              }),
              {
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              },
            ),
            'days-of-week': t.Optional(
              t.Array(
                t.UnionEnum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'], {
                  description: 'Day in a week, in three letters format',
                  default: undefined,
                }),
                { description: 'Days in a week in which the schedule triggers.' },
              ),
            ),
            months: t.Optional(
              t.Array(
                t.UnionEnum(
                  [
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ],
                  { description: 'Month, in three letters format.', default: undefined },
                ),
                { description: 'Months in which the schedule triggers.' },
              ),
            ),
          }),
        ],
        { description: 'Timetable that specifies when a schedule triggers.' },
      ),
      'updated-at': t.Date({ description: 'The date and time the pipeline was last updated.' }),
      name: t.String({ description: 'Name of the schedule.' }),
      'created-at': t.Date({ description: 'The date and time the pipeline was created.' }),
      'project-slug': t.String({
        example: 'gh/CircleCI-Public/api-preview-docs',
        description: 'The project-slug for the schedule',
      }),
      parameters: t.Record(
        t.String(),
        t.Union([t.Integer({ maximum: 9007199254740991 }), t.String(), t.Boolean()]),
        {
          example: { deploy_prod: true, branch: 'feature/design-new-api' },
          description:
            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        },
      ),
      actor: t.Object(
        {
          avatar_url: t.String({ description: "URL to the user's avatar on the VCS" }),
          id: t.String({ format: 'uuid', description: 'The unique ID of the user.' }),
          login: t.String({
            title: 'Login',
            description: 'The login information for the user on the VCS.',
          }),
          name: t.String({ description: 'The name of the user.' }),
        },
        {
          title: 'User',
          description: 'The attribution actor who will run the scheduled pipeline.',
        },
      ),
      description: t.String({ description: 'Description of the schedule.' }),
    },
    { title: 'Schedule', description: 'A schedule response' },
  ),
  getScheduleByIdResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  deleteScheduleByIdParams: t.Object({ 'schedule-id': t.String({ format: 'uuid' }) }),
  deleteScheduleByIdResponse200: t.Object(
    { message: t.String({ description: 'A human-readable message' }) },
    { title: 'MessageResponse', description: 'message response' },
  ),
  deleteScheduleByIdResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  updateScheduleParams: t.Object({ 'schedule-id': t.String({ format: 'uuid' }) }),
  updateScheduleBody: t.Object(
    {
      description: t.Optional(t.String({ description: 'Description of the schedule.' })),
      name: t.Optional(t.String({ description: 'Name of the schedule.' })),
      timetable: t.Optional(
        t.Object(
          {
            'per-hour': t.Optional(
              t.Integer({
                format: 'integer',
                maximum: 9007199254740991,
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
            ),
            'hours-of-day': t.Optional(
              t.Array(
                t.Integer({
                  format: 'integer',
                  maximum: 9007199254740991,
                  description: 'Hour in a day in UTC, value must be between 0 and 24',
                }),
                { description: 'Hours in a day in which the schedule triggers.' },
              ),
            ),
            'days-of-week': t.Optional(
              t.Array(
                t.UnionEnum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'], {
                  description: 'Day in a week, in three letters format',
                  default: undefined,
                }),
                { description: 'Days in a week in which the schedule triggers.' },
              ),
            ),
            'days-of-month': t.Optional(
              t.Array(
                t.Integer({
                  format: 'integer',
                  maximum: 9007199254740991,
                  description: 'Day in a month, between 1 and 31.',
                }),
                {
                  description:
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                },
              ),
            ),
            months: t.Optional(
              t.Array(
                t.UnionEnum(
                  [
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ],
                  { description: 'Month, in three letters format.', default: undefined },
                ),
                { description: 'Months in which the schedule triggers.' },
              ),
            ),
          },
          { description: 'Timetable that specifies when a schedule triggers.' },
        ),
      ),
      'attribution-actor': t.Optional(
        t.UnionEnum(['current', 'system'], {
          example: 'current',
          description: 'The attribution-actor of the scheduled pipeline.',
          default: undefined,
        }),
      ),
      parameters: t.Optional(
        t.Record(
          t.String(),
          t.Union([t.Integer({ maximum: 9007199254740991 }), t.String(), t.Boolean()]),
          {
            example: { deploy_prod: true, branch: 'feature/design-new-api' },
            description:
              'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
          },
        ),
      ),
    },
    {
      title: 'UpdateScheduleParameters',
      description: 'The parameters for an update schedule request',
    },
  ),
  updateScheduleResponse200: t.Object(
    {
      id: t.String({ format: 'uuid', description: 'The unique ID of the schedule.' }),
      timetable: t.Union(
        [
          t.Object({
            'per-hour': t.Integer({
              format: 'integer',
              maximum: 9007199254740991,
              description:
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
            }),
            'hours-of-day': t.Array(
              t.Integer({
                format: 'integer',
                maximum: 9007199254740991,
                description: 'Hour in a day in UTC, value must be between 0 and 24',
              }),
              { description: 'Hours in a day in which the schedule triggers.' },
            ),
            'days-of-week': t.Array(
              t.UnionEnum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'], {
                description: 'Day in a week, in three letters format',
                default: undefined,
              }),
              { description: 'Days in a week in which the schedule triggers.' },
            ),
            'days-of-month': t.Optional(
              t.Array(
                t.Integer({
                  format: 'integer',
                  maximum: 9007199254740991,
                  description: 'Day in a month, between 1 and 31.',
                }),
                {
                  description:
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                },
              ),
            ),
            months: t.Optional(
              t.Array(
                t.UnionEnum(
                  [
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ],
                  { description: 'Month, in three letters format.', default: undefined },
                ),
                { description: 'Months in which the schedule triggers.' },
              ),
            ),
          }),
          t.Object({
            'per-hour': t.Integer({
              format: 'integer',
              maximum: 9007199254740991,
              description:
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
            }),
            'hours-of-day': t.Array(
              t.Integer({
                format: 'integer',
                maximum: 9007199254740991,
                description: 'Hour in a day in UTC, value must be between 0 and 24',
              }),
              { description: 'Hours in a day in which the schedule triggers.' },
            ),
            'days-of-month': t.Array(
              t.Integer({
                format: 'integer',
                maximum: 9007199254740991,
                description: 'Day in a month, between 1 and 31.',
              }),
              {
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              },
            ),
            'days-of-week': t.Optional(
              t.Array(
                t.UnionEnum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'], {
                  description: 'Day in a week, in three letters format',
                  default: undefined,
                }),
                { description: 'Days in a week in which the schedule triggers.' },
              ),
            ),
            months: t.Optional(
              t.Array(
                t.UnionEnum(
                  [
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ],
                  { description: 'Month, in three letters format.', default: undefined },
                ),
                { description: 'Months in which the schedule triggers.' },
              ),
            ),
          }),
        ],
        { description: 'Timetable that specifies when a schedule triggers.' },
      ),
      'updated-at': t.Date({ description: 'The date and time the pipeline was last updated.' }),
      name: t.String({ description: 'Name of the schedule.' }),
      'created-at': t.Date({ description: 'The date and time the pipeline was created.' }),
      'project-slug': t.String({
        example: 'gh/CircleCI-Public/api-preview-docs',
        description: 'The project-slug for the schedule',
      }),
      parameters: t.Record(
        t.String(),
        t.Union([t.Integer({ maximum: 9007199254740991 }), t.String(), t.Boolean()]),
        {
          example: { deploy_prod: true, branch: 'feature/design-new-api' },
          description:
            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        },
      ),
      actor: t.Object(
        {
          avatar_url: t.String({ description: "URL to the user's avatar on the VCS" }),
          id: t.String({ format: 'uuid', description: 'The unique ID of the user.' }),
          login: t.String({
            title: 'Login',
            description: 'The login information for the user on the VCS.',
          }),
          name: t.String({ description: 'The name of the user.' }),
        },
        {
          title: 'User',
          description: 'The attribution actor who will run the scheduled pipeline.',
        },
      ),
      description: t.String({ description: 'Description of the schedule.' }),
    },
    { title: 'Schedule', description: 'A schedule response' },
  ),
  updateScheduleResponsedefault: t.Object({ message: t.Optional(t.String()) }),
} as const

export type ScheduleModel = {
  [k in keyof typeof ScheduleModel]: UnwrapSchema<(typeof ScheduleModel)[k]>
}
