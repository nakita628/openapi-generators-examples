import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AlertAuditReportFileInfoSchema,
  AlertSettingsSchema,
  DeleteRangeInfoSchema,
  DutyAuditReportFileInfoSchema,
  ErrorResponseContentSchema,
  EventSourceEndpointInfoSchema,
  InvitedUserInfoSchema,
  ScheduleInfoSchema,
  TeamDutySummaryInfoSchema,
  TeamInfoSchema,
  TeamProfileSchema,
  TeamSetupProgressSchema,
  UserInfoSchema,
  UserInvitationInfoSchema,
  UserInvitationResultSchema,
  UserMembershipSchema,
  UsersInvitationSchema,
} from '../components'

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

export const teamsHandler = new Hono()
  .get(
    '/teams',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TeamInfoSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(TeamInfoSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(TeamInfoSchema))) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get infos of all teams.',
      tags: ['Teams'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TeamInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(TeamInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(TeamInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Gets infos of a specific team.',
      tags: ['Teams'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/alertReports',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AlertAuditReportFileInfoSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AlertAuditReportFileInfoSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(AlertAuditReportFileInfoSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get information about downloadable alert reports',
      tags: ['Teams'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/alertReports/:fileName',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Returns Alert Report',
      tags: ['Teams'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamId: Type.String(), fileName: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/alertSettings',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AlertSettingsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(AlertSettingsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(AlertSettingsSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Gets alert settings of a specific team.',
      tags: ['Teams'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/alertSettings',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AlertSettingsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(AlertSettingsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(AlertSettingsSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Sets alert settings of a specific team.',
      tags: ['Teams'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    validator('json', toStandardSchemaV1(AlertSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/dutyReports',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DutyAuditReportFileInfoSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DutyAuditReportFileInfoSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(DutyAuditReportFileInfoSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get Information about downloadable reports',
      tags: ['Duties'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/dutyReports/:fileName',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Download duty report with a specific fileName',
      tags: ['Duties'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamId: Type.String(), fileName: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/dutysummary',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TeamDutySummaryInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(TeamDutySummaryInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(TeamDutySummaryInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get duty assistant info for a team',
      tags: ['Duties'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          lastTwoDuties: Type.Optional(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/eventSources',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EventSourceEndpointInfoSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EventSourceEndpointInfoSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(EventSourceEndpointInfoSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Gets event sources of a specific team.',
      tags: ['Teams'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/memberships',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(InvitedUserInfoSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(InvitedUserInfoSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(InvitedUserInfoSchema))),
            },
          },
          description: 'User invitations are returned.',
        },
        '204': { description: 'Request was canceled.' },
        '400': {
          description:
            'Required parameters or authentifaction info could not be found in the request/claims.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: "You're not allowed to request the access all required entities.",
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get all invites of a team.',
      tags: ['TeamsMemberships'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/memberships',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserInvitationResultSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserInvitationResultSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserInvitationResultSchema))),
            },
          },
          description: 'User invitation results are returned.',
        },
        '204': { description: 'Request was canceled.' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description:
            'Required parameters or authentifaction info could not be found in the request/claims.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: "You're not allowed to request the access all required entities.",
        },
        '404': { description: 'Required entities could not be found in the database.' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Invite users to a team',
      tags: ['TeamsMemberships'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    validator('json', toStandardSchemaV1(UsersInvitationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/memberships/resendInviteMail',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Success',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Sends invite email again if an invite exists',
      tags: ['TeamsMemberships'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    validator('json', toStandardSchemaV1(UserInvitationInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:teamId/memberships/:userId',
    describeRoute({
      description:
        "Updates the user's team membership. You can move the user to another team within the subscription\r\nand/or change the user's role.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(UserInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(UserInfoSchema)) },
          },
          description: 'User was successfully updated.',
        },
        '204': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Request was canceled.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description:
            'Required parameters or authentifaction info could not be found in the request/claims.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: "You're not allowed to request the access all required entities.",
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: "Update user's team membership.",
      tags: ['TeamsMemberships'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamId: Type.String(), userId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ requesterUserId: Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(UserMembershipSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:teamId/memberships/:userId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Success message',
        },
        '204': { description: 'Request was canceled.' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description:
            'Required parameters or authentifaction info could not be found in the request/claims.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: "You're not allowed to request the access all required entities.",
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary:
        'Removes a user or invitation from a team, and may delete the user if he is not in any team.',
      tags: ['TeamsMemberships'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamId: Type.String(), userId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ requesterUserId: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:teamId/profile',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TeamInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(TeamInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(TeamInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Updates team profile of a team',
      tags: ['Teams'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    validator('json', toStandardSchemaV1(TeamProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/schedules',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScheduleInfoSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(ScheduleInfoSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(ScheduleInfoSchema))) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Returns information about all duties that belong to the team.',
      tags: ['Duties'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          UserId: Type.Optional(Type.String()),
          MinDate: Type.Optional(Type.String({ format: 'date-time' })),
          Limit: Type.Optional(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/schedules',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScheduleInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ScheduleInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ScheduleInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Conflict',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Create/Update given duty schedule.',
      tags: ['Duties'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    validator('json', toStandardSchemaV1(ScheduleInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/schedules/deleteRange',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScheduleInfoSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(ScheduleInfoSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(ScheduleInfoSchema))) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Conflict',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Delete duty schedules in range',
      tags: ['Duties'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    validator('json', toStandardSchemaV1(DeleteRangeInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/schedules/multiple',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScheduleInfoSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(ScheduleInfoSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(ScheduleInfoSchema))) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Conflict',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Save multiple schedules. It is possible to override existing schedules if you wish',
      tags: ['Duties'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          overrideExisting: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(Type.Array(ScheduleInfoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:teamId/schedules/:dutyId',
    describeRoute({
      responses: {
        '204': { description: 'Success' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Delete a specific duty.',
      tags: ['Duties'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamId: Type.String(), dutyId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/schedules/:scheduleId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScheduleInfoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ScheduleInfoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ScheduleInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Returns information of the duty schedule with the specified Id.',
      tags: ['Duties'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ teamId: Type.String(), scheduleId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/setupProgress',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TeamSetupProgressSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(TeamSetupProgressSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(TeamSetupProgressSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ErrorResponseContentSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Gets setup progress of a specific team.',
      tags: ['Teams'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
