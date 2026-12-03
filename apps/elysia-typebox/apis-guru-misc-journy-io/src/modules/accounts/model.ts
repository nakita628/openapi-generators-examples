import { t, type UnwrapSchema } from 'elysia'

export const AccountsModel = {
  deleteAccountBody: t.Object(
    {
      identification: t.Object(
        {
          accountId: t.Optional(
            t.String({ description: 'Unique identifier for the account in your database' }),
          ),
          domain: t.Optional(
            t.String({ description: 'The domain associated with the account (e.g. acme-inc.com)' }),
          ),
        },
        {
          minProperties: 1,
          description: 'Account identification requires an accountId, domain or both',
        },
      ),
    },
    { description: 'Delete an account' },
  ),
  deleteAccountResponse202: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  deleteAccountResponse400: t.Intersect([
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
  deleteAccountResponse401: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  deleteAccountResponse403: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  deleteAccountResponse429: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  deleteAccountResponse500: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  upsertAccountBody: t.Object(
    {
      identification: t.Object(
        {
          accountId: t.Optional(
            t.String({ description: 'Unique identifier for the account in your database' }),
          ),
          domain: t.Optional(
            t.String({ description: 'The domain associated with the account (e.g. acme-inc.com)' }),
          ),
        },
        {
          minProperties: 1,
          description: 'Account identification requires an accountId, domain or both',
        },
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
    { description: 'Update properties and/or members of an account' },
  ),
  upsertAccountResponse201: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object(
      { message: t.String({ example: 'Account will be created or updated' }) },
      { description: 'The message specifies what is done' },
    ),
    t.Object(
      {
        rejected: t.Optional(
          t.Record(t.String(), t.String(), {
            example: { created_at: 'Expected a date but found a boolean.' },
            description: 'If validation fails, specifies the property name and error message',
          }),
        ),
      },
      { description: 'Specifies if any warnings occurred when validating the properties' },
    ),
  ]),
  upsertAccountResponse400: t.Intersect([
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
  upsertAccountResponse401: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  upsertAccountResponse403: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  upsertAccountResponse429: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  upsertAccountResponse500: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  addUserToAccountBody: t.Object(
    {
      account: t.Object(
        {
          accountId: t.Optional(
            t.String({ description: 'Unique identifier for the account in your database' }),
          ),
          domain: t.Optional(
            t.String({ description: 'The domain associated with the account (e.g. acme-inc.com)' }),
          ),
        },
        {
          minProperties: 1,
          description: 'Account identification requires an accountId, domain or both',
        },
      ),
      users: t.Array(
        t.Object({
          identification: t.Object(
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
        }),
      ),
    },
    { description: 'The identification for user and account' },
  ),
  addUserToAccountResponse201: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  addUserToAccountResponse400: t.Intersect([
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
  addUserToAccountResponse401: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  addUserToAccountResponse429: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  addUserToAccountResponse500: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  removeUserFromAccountBody: t.Object(
    {
      account: t.Object(
        {
          accountId: t.Optional(
            t.String({ description: 'Unique identifier for the account in your database' }),
          ),
          domain: t.Optional(
            t.String({ description: 'The domain associated with the account (e.g. acme-inc.com)' }),
          ),
        },
        {
          minProperties: 1,
          description: 'Account identification requires an accountId, domain or both',
        },
      ),
      users: t.Array(
        t.Object({
          identification: t.Object(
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
        }),
      ),
    },
    { description: 'The identification for user and account' },
  ),
  removeUserFromAccountResponse204: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  removeUserFromAccountResponse400: t.Intersect([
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
  removeUserFromAccountResponse401: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  removeUserFromAccountResponse429: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  removeUserFromAccountResponse500: t.Intersect([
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

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}
