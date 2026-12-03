import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  deleteUserBody: t.Object(
    {
      identification: t.Object(
        {
          email: t.Optional(
            t.String({ format: 'email', description: 'Email address of the user' }),
          ),
          userId: t.Optional(
            t.String({ description: 'Unique identifier for the user in your database' }),
          ),
        },
        { minProperties: 1, description: 'User identification requires a userId, email or both' },
      ),
    },
    { description: 'Delete a user' },
  ),
  deleteUserResponse202: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  deleteUserResponse400: t.Intersect([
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
  deleteUserResponse401: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  deleteUserResponse403: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  deleteUserResponse429: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  deleteUserResponse500: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  upsertUserBody: t.Object(
    {
      identification: t.Object(
        {
          email: t.Optional(
            t.String({ format: 'email', description: 'Email address of the user' }),
          ),
          userId: t.Optional(
            t.String({ description: 'Unique identifier for the user in your database' }),
          ),
        },
        { minProperties: 1, description: 'User identification requires a userId, email or both' },
      ),
      properties: t.Optional(
        t.Record(
          t.String(),
          t.Union([t.Union([t.String(), t.Null()]), t.Boolean(), t.Number(), t.Array(t.String())]),
          {
            description:
              'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
          },
        ),
      ),
    },
    { description: 'Update properties of a user' },
  ),
  upsertUserResponse201: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object(
      { message: t.String({ example: 'User will be created or updated' }) },
      { description: 'The message specifies what is done' },
    ),
    t.Object(
      {
        rejected: t.Optional(
          t.Record(t.String(), t.String(), {
            example: { created_at: 'Expected a date but found a boolean.' },
            description: 'If validation fails, specifies property name and error description',
          }),
        ),
      },
      { description: 'Specifies if any warnings occurred when validating the properties' },
    ),
  ]),
  upsertUserResponse400: t.Intersect([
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
  upsertUserResponse401: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  upsertUserResponse403: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  upsertUserResponse429: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  upsertUserResponse500: t.Intersect([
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

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
