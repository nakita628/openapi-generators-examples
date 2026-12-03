import { t, type UnwrapSchema } from 'elysia'

export const TrackModel = {
  trackEventBody: t.Object(
    {
      identification: t.Object(
        {
          account: t.Optional(
            t.Object(
              {
                accountId: t.Optional(
                  t.String({ description: 'Unique identifier for the account in your database' }),
                ),
                domain: t.Optional(
                  t.String({
                    description: 'The domain associated with the account (e.g. acme-inc.com)',
                  }),
                ),
              },
              {
                minProperties: 1,
                description: 'Account identification requires an accountId, domain or both',
              },
            ),
          ),
          user: t.Optional(
            t.Object(
              {
                email: t.Optional(
                  t.String({ format: 'email', description: 'Email address of the user' }),
                ),
                userId: t.Optional(
                  t.String({ description: 'Unique identifier for the user in your database' }),
                ),
              },
              {
                minProperties: 1,
                description: 'User identification requires a userId, email or both',
              },
            ),
          ),
        },
        { minProperties: 1, description: 'Event identification requires a user, account or both' },
      ),
      metadata: t.Optional(
        t.Record(t.String(), t.Union([t.String(), t.Boolean(), t.Number(), t.String()]), {
          description:
            'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        }),
      ),
      name: t.String(),
      triggeredAt: t.Optional(
        t.String({ description: 'If left blank this defaults to the current datetime' }),
      ),
    },
    { description: 'Event for a user or an account' },
  ),
  trackEventResponse201: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  trackEventResponse400: t.Intersect([
    t.Intersect([
      t.Object(
        { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
        {
          description:
            'The basic response containing the unique ID of the request and the response status',
        },
      ),
      t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
    ]),
    t.Object(
      {
        errors: t.Object(
          {
            fields: t.Optional(
              t.Record(t.String(), t.String(), {
                description: 'All input fields that seemed incorrect',
              }),
            ),
            parameters: t.Optional(
              t.Object(
                {
                  header: t.Optional(t.Record(t.String(), t.String())),
                  path: t.Optional(t.Record(t.String(), t.String())),
                  query: t.Optional(t.Record(t.String(), t.String())),
                },
                { description: 'All query-, header- and path- parameters that seemed incorrect' },
              ),
            ),
          },
          { description: 'Map that sums up all received values that seemed incorrect' },
        ),
      },
      { description: 'Specify the fields and/ or parameters that had errors' },
    ),
  ]),
  trackEventResponse401: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  trackEventResponse403: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  trackEventResponse429: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  trackEventResponse500: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
} as const

export type TrackModel = { [k in keyof typeof TrackModel]: UnwrapSchema<(typeof TrackModel)[k]> }
