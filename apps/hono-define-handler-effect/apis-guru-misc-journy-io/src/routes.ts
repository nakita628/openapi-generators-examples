import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const deleteAccountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      identification: Schema.StructWithRest(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier for the account in your database',
            }),
          ),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The domain associated with the account (e.g. acme-inc.com)',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
        .annotate({ description: 'Account identification requires an accountId, domain or both' }),
    }).annotate({ description: 'Delete an account' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
      }).annotate({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }).fields,
      ...Schema.Struct({ message: Schema.String }).annotate({
        description: 'The message specifies what is done',
      }).fields,
    }),
  ),
})

export const postAccountsUpsertHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      identification: Schema.StructWithRest(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier for the account in your database',
            }),
          ),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The domain associated with the account (e.g. acme-inc.com)',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
        .annotate({ description: 'Account identification requires an accountId, domain or both' }),
      properties: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Union([
            Schema.NullOr(Schema.String),
            Schema.Boolean,
            Schema.Number,
            Schema.Array(Schema.String),
          ]),
        ).annotate({
          description:
            'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        }),
      ),
    }).annotate({ description: 'Update properties and/or members of an account' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
      }).annotate({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }).fields,
      ...Schema.Struct({
        message: Schema.String.annotate({
          jsonSchemaExamples: ['Account will be created or updated'],
        }),
      }).annotate({ description: 'The message specifies what is done' }).fields,
      ...Schema.Struct({
        rejected: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.String).annotate({
            description: 'If validation fails, specifies the property name and error message',
            jsonSchemaExamples: [{ created_at: 'Expected a date but found a boolean.' }],
          }),
        ),
      }).annotate({
        description: 'Specifies if any warnings occurred when validating the properties',
      }).fields,
    }),
  ),
})

export const postAccountsUsersAddHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      account: Schema.StructWithRest(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier for the account in your database',
            }),
          ),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The domain associated with the account (e.g. acme-inc.com)',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
        .annotate({ description: 'Account identification requires an accountId, domain or both' }),
      users: Schema.Array(
        Schema.Struct({
          identification: Schema.StructWithRest(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({ description: 'Email address of the user' }),
              ),
              userId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Unique identifier for the user in your database',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
            .annotate({ description: 'User identification requires a userId, email or both' }),
        }),
      ),
    }).annotate({ description: 'The identification for user and account' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
      }).annotate({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }).fields,
      ...Schema.Struct({ message: Schema.String }).annotate({
        description: 'The message specifies what is done',
      }).fields,
    }),
  ),
})

export const postAccountsUsersRemoveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      account: Schema.StructWithRest(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier for the account in your database',
            }),
          ),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The domain associated with the account (e.g. acme-inc.com)',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
        .annotate({ description: 'Account identification requires an accountId, domain or both' }),
      users: Schema.Array(
        Schema.Struct({
          identification: Schema.StructWithRest(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({ description: 'Email address of the user' }),
              ),
              userId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Unique identifier for the user in your database',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
            .annotate({ description: 'User identification requires a userId, email or both' }),
        }),
      ),
    }).annotate({ description: 'The identification for user and account' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
      }).annotate({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }).fields,
      ...Schema.Struct({ message: Schema.String }).annotate({
        description: 'The message specifies what is done',
      }).fields,
    }),
  ),
})

export const getEventsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
      }).annotate({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }).fields,
      ...Schema.Struct({
        data: Schema.Array(
          Schema.Struct({
            group: Schema.optionalKey(
              Schema.Struct({ id: Schema.String, name: Schema.String }).annotate({
                description: 'Event group details',
              }),
            ),
            id: Schema.String,
            name: Schema.String,
          }).annotate({ description: 'Event details' }),
        ),
      }).fields,
    }),
  ),
})

export const postEventsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      identification: Schema.StructWithRest(
        Schema.Struct({
          account: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                accountId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Unique identifier for the account in your database',
                  }),
                ),
                domain: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The domain associated with the account (e.g. acme-inc.com)',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
              .annotate({
                description: 'Account identification requires an accountId, domain or both',
              }),
          ),
          user: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({ description: 'Email address of the user' }),
                ),
                userId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Unique identifier for the user in your database',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
              .annotate({ description: 'User identification requires a userId, email or both' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
        .annotate({ description: 'Event identification requires a user, account or both' }),
      metadata: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Union([Schema.String, Schema.Boolean, Schema.Number]),
        ).annotate({
          description:
            'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        }),
      ),
      name: Schema.String,
      triggeredAt: Schema.optionalKey(
        Schema.String.annotate({
          description: 'If left blank this defaults to the current datetime',
        }),
      ),
    }).annotate({ description: 'Event for a user or an account' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
      }).annotate({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }).fields,
      ...Schema.Struct({ message: Schema.String }).annotate({
        description: 'The message specifies what is done',
      }).fields,
    }),
  ),
})

export const postLinkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceId: Schema.String,
      identification: Schema.StructWithRest(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: 'Email address of the user' }),
          ),
          userId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier for the user in your database',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
        .annotate({ description: 'User identification requires a userId, email or both' }),
    }).annotate({ description: 'Link web activity to user' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
      }).annotate({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }).fields,
      ...Schema.Struct({ message: Schema.String }).annotate({
        description: 'The message specifies what is done',
      }).fields,
    }),
  ),
})

export const getPropertiesAccountsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
      }).annotate({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }).fields,
      ...Schema.Struct({
        data: Schema.Array(
          Schema.Struct({
            group: Schema.optionalKey(
              Schema.Struct({ id: Schema.String, name: Schema.String }).annotate({
                description: 'Property group details',
              }),
            ),
            isComputed: Schema.Boolean,
            label: Schema.String,
            name: Schema.String,
          }).annotate({ description: 'Properties details' }),
        ),
      }).fields,
    }),
  ),
})

export const getPropertiesUsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
      }).annotate({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }).fields,
      ...Schema.Struct({
        data: Schema.Array(
          Schema.Struct({
            group: Schema.optionalKey(
              Schema.Struct({ id: Schema.String, name: Schema.String }).annotate({
                description: 'Property group details',
              }),
            ),
            isComputed: Schema.Boolean,
            label: Schema.String,
            name: Schema.String,
          }).annotate({ description: 'Properties details' }),
        ),
      }).fields,
    }),
  ),
})

export const getSegmentsAccountsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
      }).annotate({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }).fields,
      ...Schema.Struct({
        data: Schema.Array(
          Schema.Struct({ id: Schema.String, name: Schema.String }).annotate({
            description: 'Segment details',
          }),
        ),
      }).fields,
    }),
  ),
})

export const getSegmentsUsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
      }).annotate({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }).fields,
      ...Schema.Struct({
        data: Schema.Array(
          Schema.Struct({ id: Schema.String, name: Schema.String }).annotate({
            description: 'Segment details',
          }),
        ),
      }).fields,
    }),
  ),
})

export const postTrackHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      identification: Schema.StructWithRest(
        Schema.Struct({
          account: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                accountId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Unique identifier for the account in your database',
                  }),
                ),
                domain: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The domain associated with the account (e.g. acme-inc.com)',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
              .annotate({
                description: 'Account identification requires an accountId, domain or both',
              }),
          ),
          user: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({ description: 'Email address of the user' }),
                ),
                userId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Unique identifier for the user in your database',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
              .annotate({ description: 'User identification requires a userId, email or both' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
        .annotate({ description: 'Event identification requires a user, account or both' }),
      metadata: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Union([Schema.String, Schema.Boolean, Schema.Number, Schema.String]),
        ).annotate({
          description:
            'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        }),
      ),
      name: Schema.String,
      triggeredAt: Schema.optionalKey(
        Schema.String.annotate({
          description: 'If left blank this defaults to the current datetime',
        }),
      ),
    }).annotate({ description: 'Event for a user or an account' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
      }).annotate({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }).fields,
      ...Schema.Struct({ message: Schema.String }).annotate({
        description: 'The message specifies what is done',
      }).fields,
    }),
  ),
})

export const getTrackingSnippetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
      }).annotate({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }).fields,
      ...Schema.Struct({
        data: Schema.Struct({ domain: Schema.String, snippet: Schema.String }).annotate({
          description: 'A snippet',
        }),
      }).fields,
    }),
  ),
})

export const deleteUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      identification: Schema.StructWithRest(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: 'Email address of the user' }),
          ),
          userId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier for the user in your database',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
        .annotate({ description: 'User identification requires a userId, email or both' }),
    }).annotate({ description: 'Delete a user' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
      }).annotate({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }).fields,
      ...Schema.Struct({ message: Schema.String }).annotate({
        description: 'The message specifies what is done',
      }).fields,
    }),
  ),
})

export const postUsersUpsertHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      identification: Schema.StructWithRest(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: 'Email address of the user' }),
          ),
          userId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier for the user in your database',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
        .annotate({ description: 'User identification requires a userId, email or both' }),
      properties: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Union([
            Schema.NullOr(Schema.String),
            Schema.Boolean,
            Schema.Number,
            Schema.Array(Schema.String),
          ]),
        ).annotate({
          description:
            'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        }),
      ),
    }).annotate({ description: 'Update properties of a user' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
      }).annotate({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }).fields,
      ...Schema.Struct({
        message: Schema.String.annotate({
          jsonSchemaExamples: ['User will be created or updated'],
        }),
      }).annotate({ description: 'The message specifies what is done' }).fields,
      ...Schema.Struct({
        rejected: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.String).annotate({
            description: 'If validation fails, specifies property name and error description',
            jsonSchemaExamples: [{ created_at: 'Expected a date but found a boolean.' }],
          }),
        ),
      }).annotate({
        description: 'Specifies if any warnings occurred when validating the properties',
      }).fields,
    }),
  ),
})

export const getValidateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        meta: Schema.Struct({ requestId: Schema.String, status: Schema.Number }),
      }).annotate({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }).fields,
      ...Schema.Struct({
        data: Schema.Struct({ permissions: Schema.Array(Schema.String) }).annotate({
          description: 'Validation of API Key',
        }),
      }).fields,
    }),
  ),
})
