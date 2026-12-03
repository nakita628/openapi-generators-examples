import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = {
  getEventsResponse200: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({
      data: t.Array(
        t.Object(
          {
            group: t.Optional(
              t.Object(
                { id: t.String(), name: t.String() },
                { description: 'Event group details' },
              ),
            ),
            id: t.String(),
            name: t.String(),
          },
          { description: 'Event details' },
        ),
      ),
    }),
  ]),
  getEventsResponse400: t.Intersect([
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
  getEventsResponse401: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  getEventsResponse403: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  getEventsResponse429: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  getEventsResponse500: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  trackJourneyEventBody: t.Object(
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
        t.Record(t.String(), t.Union([t.String(), t.Boolean(), t.Number()]), {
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
  trackJourneyEventResponse201: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  trackJourneyEventResponse400: t.Intersect([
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
  trackJourneyEventResponse401: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  trackJourneyEventResponse403: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  trackJourneyEventResponse429: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  trackJourneyEventResponse500: t.Intersect([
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

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
