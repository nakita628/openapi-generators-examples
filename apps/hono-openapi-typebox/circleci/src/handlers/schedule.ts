import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const scheduleHandler = new Hono()
  .get(
    '/schedule/:schedule-id',
    describeRoute({
      summary:
        'Get a schedule by ID. Available only on schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions.',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet a schedule by id.',
      tags: ['Schedule'],
      operationId: 'getScheduleById',
      responses: {
        '200': {
          description: 'A schedule object.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String({
                        format: 'uuid',
                        description: 'The unique ID of the schedule.',
                      }),
                      timetable: Type.Union(
                        [
                          Type.Object({
                            'per-hour': Type.Integer({
                              description:
                                'Number of times a schedule triggers per hour, value must be between 1 and 60',
                            }),
                            'hours-of-day': Type.Array(
                              Type.Integer({
                                description: 'Hour in a day in UTC, value must be between 0 and 24',
                              }),
                              { description: 'Hours in a day in which the schedule triggers.' },
                            ),
                            'days-of-week': Type.Array(
                              Type.Union(
                                [
                                  Type.Literal('TUE'),
                                  Type.Literal('SAT'),
                                  Type.Literal('SUN'),
                                  Type.Literal('MON'),
                                  Type.Literal('THU'),
                                  Type.Literal('WED'),
                                  Type.Literal('FRI'),
                                ],
                                { description: 'Day in a week, in three letters format' },
                              ),
                              { description: 'Days in a week in which the schedule triggers.' },
                            ),
                            'days-of-month': Type.Optional(
                              Type.Array(
                                Type.Integer({ description: 'Day in a month, between 1 and 31.' }),
                                {
                                  description:
                                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                                },
                              ),
                            ),
                            months: Type.Optional(
                              Type.Array(
                                Type.Union(
                                  [
                                    Type.Literal('MAR'),
                                    Type.Literal('NOV'),
                                    Type.Literal('DEC'),
                                    Type.Literal('JUN'),
                                    Type.Literal('MAY'),
                                    Type.Literal('OCT'),
                                    Type.Literal('FEB'),
                                    Type.Literal('APR'),
                                    Type.Literal('SEP'),
                                    Type.Literal('AUG'),
                                    Type.Literal('JAN'),
                                    Type.Literal('JUL'),
                                  ],
                                  { description: 'Month, in three letters format.' },
                                ),
                                { description: 'Months in which the schedule triggers.' },
                              ),
                            ),
                          }),
                          Type.Object({
                            'per-hour': Type.Integer({
                              description:
                                'Number of times a schedule triggers per hour, value must be between 1 and 60',
                            }),
                            'hours-of-day': Type.Array(
                              Type.Integer({
                                description: 'Hour in a day in UTC, value must be between 0 and 24',
                              }),
                              { description: 'Hours in a day in which the schedule triggers.' },
                            ),
                            'days-of-month': Type.Array(
                              Type.Integer({ description: 'Day in a month, between 1 and 31.' }),
                              {
                                description:
                                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                              },
                            ),
                            'days-of-week': Type.Optional(
                              Type.Array(
                                Type.Union(
                                  [
                                    Type.Literal('TUE'),
                                    Type.Literal('SAT'),
                                    Type.Literal('SUN'),
                                    Type.Literal('MON'),
                                    Type.Literal('THU'),
                                    Type.Literal('WED'),
                                    Type.Literal('FRI'),
                                  ],
                                  { description: 'Day in a week, in three letters format' },
                                ),
                                { description: 'Days in a week in which the schedule triggers.' },
                              ),
                            ),
                            months: Type.Optional(
                              Type.Array(
                                Type.Union(
                                  [
                                    Type.Literal('MAR'),
                                    Type.Literal('NOV'),
                                    Type.Literal('DEC'),
                                    Type.Literal('JUN'),
                                    Type.Literal('MAY'),
                                    Type.Literal('OCT'),
                                    Type.Literal('FEB'),
                                    Type.Literal('APR'),
                                    Type.Literal('SEP'),
                                    Type.Literal('AUG'),
                                    Type.Literal('JAN'),
                                    Type.Literal('JUL'),
                                  ],
                                  { description: 'Month, in three letters format.' },
                                ),
                                { description: 'Months in which the schedule triggers.' },
                              ),
                            ),
                          }),
                        ],
                        { description: 'Timetable that specifies when a schedule triggers.' },
                      ),
                      'updated-at': Type.String({
                        format: 'date-time',
                        description: 'The date and time the pipeline was last updated.',
                      }),
                      name: Type.String({ description: 'Name of the schedule.' }),
                      'created-at': Type.String({
                        format: 'date-time',
                        description: 'The date and time the pipeline was created.',
                      }),
                      'project-slug': Type.String({
                        description: 'The project-slug for the schedule',
                        examples: ['gh/CircleCI-Public/api-preview-docs'],
                      }),
                      parameters: Type.Record(
                        Type.String(),
                        Type.Union([Type.Integer(), Type.String(), Type.Boolean()]),
                        {
                          description:
                            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
                          examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
                        },
                      ),
                      actor: Type.Object(
                        {
                          avatar_url: Type.String({
                            description: "URL to the user's avatar on the VCS",
                          }),
                          id: Type.String({
                            format: 'uuid',
                            description: 'The unique ID of the user.',
                          }),
                          login: Type.String({
                            description: 'The login information for the user on the VCS.',
                          }),
                          name: Type.String({ description: 'The name of the user.' }),
                        },
                        {
                          description: 'The attribution actor who will run the scheduled pipeline.',
                        },
                      ),
                      description: Type.String({ description: 'Description of the schedule.' }),
                    },
                    { description: 'A schedule response' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'schedule-id': Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schedule/:schedule-id',
    describeRoute({
      summary: 'Delete a schedule',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nDeletes a schedule by ID. Available only on schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions.',
      tags: ['Schedule'],
      operationId: 'deleteScheduleById',
      responses: {
        '200': {
          description: 'A confirmation message.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { message: Type.String({ description: 'A human-readable message' }) },
                    { description: 'message response' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'schedule-id': Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schedule/:schedule-id',
    describeRoute({
      summary: 'Update a schedule',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nUpdates a schedule and returns the updated schedule. Available only on schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions. To update schedule triggers for GitHub App pipeline definitions, use the [Update trigger](https://circleci.com/docs/api/v2/index.html#tag/Trigger/operation/updateTrigger) endpoint.',
      tags: ['Schedule'],
      operationId: 'updateSchedule',
      responses: {
        '200': {
          description: 'A schedule object.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String({
                        format: 'uuid',
                        description: 'The unique ID of the schedule.',
                      }),
                      timetable: Type.Union(
                        [
                          Type.Object({
                            'per-hour': Type.Integer({
                              description:
                                'Number of times a schedule triggers per hour, value must be between 1 and 60',
                            }),
                            'hours-of-day': Type.Array(
                              Type.Integer({
                                description: 'Hour in a day in UTC, value must be between 0 and 24',
                              }),
                              { description: 'Hours in a day in which the schedule triggers.' },
                            ),
                            'days-of-week': Type.Array(
                              Type.Union(
                                [
                                  Type.Literal('TUE'),
                                  Type.Literal('SAT'),
                                  Type.Literal('SUN'),
                                  Type.Literal('MON'),
                                  Type.Literal('THU'),
                                  Type.Literal('WED'),
                                  Type.Literal('FRI'),
                                ],
                                { description: 'Day in a week, in three letters format' },
                              ),
                              { description: 'Days in a week in which the schedule triggers.' },
                            ),
                            'days-of-month': Type.Optional(
                              Type.Array(
                                Type.Integer({ description: 'Day in a month, between 1 and 31.' }),
                                {
                                  description:
                                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                                },
                              ),
                            ),
                            months: Type.Optional(
                              Type.Array(
                                Type.Union(
                                  [
                                    Type.Literal('MAR'),
                                    Type.Literal('NOV'),
                                    Type.Literal('DEC'),
                                    Type.Literal('JUN'),
                                    Type.Literal('MAY'),
                                    Type.Literal('OCT'),
                                    Type.Literal('FEB'),
                                    Type.Literal('APR'),
                                    Type.Literal('SEP'),
                                    Type.Literal('AUG'),
                                    Type.Literal('JAN'),
                                    Type.Literal('JUL'),
                                  ],
                                  { description: 'Month, in three letters format.' },
                                ),
                                { description: 'Months in which the schedule triggers.' },
                              ),
                            ),
                          }),
                          Type.Object({
                            'per-hour': Type.Integer({
                              description:
                                'Number of times a schedule triggers per hour, value must be between 1 and 60',
                            }),
                            'hours-of-day': Type.Array(
                              Type.Integer({
                                description: 'Hour in a day in UTC, value must be between 0 and 24',
                              }),
                              { description: 'Hours in a day in which the schedule triggers.' },
                            ),
                            'days-of-month': Type.Array(
                              Type.Integer({ description: 'Day in a month, between 1 and 31.' }),
                              {
                                description:
                                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                              },
                            ),
                            'days-of-week': Type.Optional(
                              Type.Array(
                                Type.Union(
                                  [
                                    Type.Literal('TUE'),
                                    Type.Literal('SAT'),
                                    Type.Literal('SUN'),
                                    Type.Literal('MON'),
                                    Type.Literal('THU'),
                                    Type.Literal('WED'),
                                    Type.Literal('FRI'),
                                  ],
                                  { description: 'Day in a week, in three letters format' },
                                ),
                                { description: 'Days in a week in which the schedule triggers.' },
                              ),
                            ),
                            months: Type.Optional(
                              Type.Array(
                                Type.Union(
                                  [
                                    Type.Literal('MAR'),
                                    Type.Literal('NOV'),
                                    Type.Literal('DEC'),
                                    Type.Literal('JUN'),
                                    Type.Literal('MAY'),
                                    Type.Literal('OCT'),
                                    Type.Literal('FEB'),
                                    Type.Literal('APR'),
                                    Type.Literal('SEP'),
                                    Type.Literal('AUG'),
                                    Type.Literal('JAN'),
                                    Type.Literal('JUL'),
                                  ],
                                  { description: 'Month, in three letters format.' },
                                ),
                                { description: 'Months in which the schedule triggers.' },
                              ),
                            ),
                          }),
                        ],
                        { description: 'Timetable that specifies when a schedule triggers.' },
                      ),
                      'updated-at': Type.String({
                        format: 'date-time',
                        description: 'The date and time the pipeline was last updated.',
                      }),
                      name: Type.String({ description: 'Name of the schedule.' }),
                      'created-at': Type.String({
                        format: 'date-time',
                        description: 'The date and time the pipeline was created.',
                      }),
                      'project-slug': Type.String({
                        description: 'The project-slug for the schedule',
                        examples: ['gh/CircleCI-Public/api-preview-docs'],
                      }),
                      parameters: Type.Record(
                        Type.String(),
                        Type.Union([Type.Integer(), Type.String(), Type.Boolean()]),
                        {
                          description:
                            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
                          examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
                        },
                      ),
                      actor: Type.Object(
                        {
                          avatar_url: Type.String({
                            description: "URL to the user's avatar on the VCS",
                          }),
                          id: Type.String({
                            format: 'uuid',
                            description: 'The unique ID of the user.',
                          }),
                          login: Type.String({
                            description: 'The login information for the user on the VCS.',
                          }),
                          name: Type.String({ description: 'The name of the user.' }),
                        },
                        {
                          description: 'The attribution actor who will run the scheduled pipeline.',
                        },
                      ),
                      description: Type.String({ description: 'Description of the schedule.' }),
                    },
                    { description: 'A schedule response' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'schedule-id': Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ description: 'Description of the schedule.' }),
            ),
            name: Type.Optional(Type.String({ description: 'Name of the schedule.' })),
            timetable: Type.Optional(
              Type.Object(
                {
                  'per-hour': Type.Optional(
                    Type.Integer({
                      description:
                        'Number of times a schedule triggers per hour, value must be between 1 and 60',
                    }),
                  ),
                  'hours-of-day': Type.Optional(
                    Type.Array(
                      Type.Integer({
                        description: 'Hour in a day in UTC, value must be between 0 and 24',
                      }),
                      { description: 'Hours in a day in which the schedule triggers.' },
                    ),
                  ),
                  'days-of-week': Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('TUE'),
                          Type.Literal('SAT'),
                          Type.Literal('SUN'),
                          Type.Literal('MON'),
                          Type.Literal('THU'),
                          Type.Literal('WED'),
                          Type.Literal('FRI'),
                        ],
                        { description: 'Day in a week, in three letters format' },
                      ),
                      { description: 'Days in a week in which the schedule triggers.' },
                    ),
                  ),
                  'days-of-month': Type.Optional(
                    Type.Array(Type.Integer({ description: 'Day in a month, between 1 and 31.' }), {
                      description:
                        'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                    }),
                  ),
                  months: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('MAR'),
                          Type.Literal('NOV'),
                          Type.Literal('DEC'),
                          Type.Literal('JUN'),
                          Type.Literal('MAY'),
                          Type.Literal('OCT'),
                          Type.Literal('FEB'),
                          Type.Literal('APR'),
                          Type.Literal('SEP'),
                          Type.Literal('AUG'),
                          Type.Literal('JAN'),
                          Type.Literal('JUL'),
                        ],
                        { description: 'Month, in three letters format.' },
                      ),
                      { description: 'Months in which the schedule triggers.' },
                    ),
                  ),
                },
                { description: 'Timetable that specifies when a schedule triggers.' },
              ),
            ),
            'attribution-actor': Type.Optional(
              Type.Union([Type.Literal('current'), Type.Literal('system')], {
                description: 'The attribution-actor of the scheduled pipeline.',
                examples: ['current'],
              }),
            ),
            parameters: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Union([Type.Integer(), Type.String(), Type.Boolean()]),
                {
                  description:
                    'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
                  examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
                },
              ),
            ),
          },
          { description: 'The parameters for an update schedule request' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
