import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const deleteAccountsHandler = defineHandler({
  json: {
    '~standard': type({
      identification: type({
        'accountId?': type('string').describe('Unique identifier for the account in your database'),
        'domain?': type('string').describe(
          'The domain associated with the account (e.g. acme-inc.com)',
        ),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe('Account identification requires an accountId, domain or both'),
    }).describe('Delete an account')['~standard'],
  },
  response: {
    '~standard': type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(type({ message: 'string' }).describe('The message specifies what is done'))['~standard'],
  },
})

export const postAccountsUpsertHandler = defineHandler({
  json: {
    '~standard': type({
      identification: type({
        'accountId?': type('string').describe('Unique identifier for the account in your database'),
        'domain?': type('string').describe(
          'The domain associated with the account (e.g. acme-inc.com)',
        ),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe('Account identification requires an accountId, domain or both'),
      'properties?': type({ '[string]': 'string | null | boolean | number | string[]' }).describe(
        'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
      ),
    }).describe('Update properties and/or members of an account')['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(type({ message: 'string' }).describe('The message specifies what is done')),
    ).and(
      type({
        'rejected?': type({ '[string]': 'string' }).describe(
          'If validation fails, specifies the property name and error message',
        ),
      }).describe('Specifies if any warnings occurred when validating the properties'),
    )['~standard'],
  },
})

export const postAccountsUsersAddHandler = defineHandler({
  json: {
    '~standard': type({
      account: type({
        'accountId?': type('string').describe('Unique identifier for the account in your database'),
        'domain?': type('string').describe(
          'The domain associated with the account (e.g. acme-inc.com)',
        ),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe('Account identification requires an accountId, domain or both'),
      users: type(
        type({
          identification: type({
            'email?': type('string.email').describe('Email address of the user'),
            'userId?': type('string').describe('Unique identifier for the user in your database'),
          })
            .narrow((data) => Object.keys(data).length >= 1)
            .describe('User identification requires a userId, email or both'),
        }),
      ).array(),
    }).describe('The identification for user and account')['~standard'],
  },
  response: {
    '~standard': type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(type({ message: 'string' }).describe('The message specifies what is done'))['~standard'],
  },
})

export const postAccountsUsersRemoveHandler = defineHandler({
  json: {
    '~standard': type({
      account: type({
        'accountId?': type('string').describe('Unique identifier for the account in your database'),
        'domain?': type('string').describe(
          'The domain associated with the account (e.g. acme-inc.com)',
        ),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe('Account identification requires an accountId, domain or both'),
      users: type(
        type({
          identification: type({
            'email?': type('string.email').describe('Email address of the user'),
            'userId?': type('string').describe('Unique identifier for the user in your database'),
          })
            .narrow((data) => Object.keys(data).length >= 1)
            .describe('User identification requires a userId, email or both'),
        }),
      ).array(),
    }).describe('The identification for user and account')['~standard'],
  },
  response: {
    '~standard': type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(type({ message: 'string' }).describe('The message specifies what is done'))['~standard'],
  },
})

export const getEventsHandler = defineHandler({
  response: {
    '~standard': type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(
      type({
        data: type(
          type({
            'group?': type({ id: 'string', name: 'string' }).describe('Event group details'),
            id: 'string',
            name: 'string',
          }).describe('Event details'),
        ).array(),
      }),
    )['~standard'],
  },
})

export const postEventsHandler = defineHandler({
  json: {
    '~standard': type({
      identification: type({
        'account?': type({
          'accountId?': type('string').describe(
            'Unique identifier for the account in your database',
          ),
          'domain?': type('string').describe(
            'The domain associated with the account (e.g. acme-inc.com)',
          ),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Account identification requires an accountId, domain or both'),
        'user?': type({
          'email?': type('string.email').describe('Email address of the user'),
          'userId?': type('string').describe('Unique identifier for the user in your database'),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('User identification requires a userId, email or both'),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe('Event identification requires a user, account or both'),
      'metadata?': type({ '[string]': 'string | boolean | number' }).describe(
        'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
      ),
      name: 'string',
      'triggeredAt?': type('string').describe(
        'If left blank this defaults to the current datetime',
      ),
    }).describe('Event for a user or an account')['~standard'],
  },
  response: {
    '~standard': type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(type({ message: 'string' }).describe('The message specifies what is done'))['~standard'],
  },
})

export const postLinkHandler = defineHandler({
  json: {
    '~standard': type({
      deviceId: 'string',
      identification: type({
        'email?': type('string.email').describe('Email address of the user'),
        'userId?': type('string').describe('Unique identifier for the user in your database'),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe('User identification requires a userId, email or both'),
    }).describe('Link web activity to user')['~standard'],
  },
  response: {
    '~standard': type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(type({ message: 'string' }).describe('The message specifies what is done'))['~standard'],
  },
})

export const getPropertiesAccountsHandler = defineHandler({
  response: {
    '~standard': type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(
      type({
        data: type(
          type({
            'group?': type({ id: 'string', name: 'string' }).describe('Property group details'),
            isComputed: 'boolean',
            label: 'string',
            name: 'string',
          }).describe('Properties details'),
        ).array(),
      }),
    )['~standard'],
  },
})

export const getPropertiesUsersHandler = defineHandler({
  response: {
    '~standard': type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(
      type({
        data: type(
          type({
            'group?': type({ id: 'string', name: 'string' }).describe('Property group details'),
            isComputed: 'boolean',
            label: 'string',
            name: 'string',
          }).describe('Properties details'),
        ).array(),
      }),
    )['~standard'],
  },
})

export const getSegmentsAccountsHandler = defineHandler({
  response: {
    '~standard': type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(
      type({
        data: type(type({ id: 'string', name: 'string' }).describe('Segment details')).array(),
      }),
    )['~standard'],
  },
})

export const getSegmentsUsersHandler = defineHandler({
  response: {
    '~standard': type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(
      type({
        data: type(type({ id: 'string', name: 'string' }).describe('Segment details')).array(),
      }),
    )['~standard'],
  },
})

export const postTrackHandler = defineHandler({
  json: {
    '~standard': type({
      identification: type({
        'account?': type({
          'accountId?': type('string').describe(
            'Unique identifier for the account in your database',
          ),
          'domain?': type('string').describe(
            'The domain associated with the account (e.g. acme-inc.com)',
          ),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Account identification requires an accountId, domain or both'),
        'user?': type({
          'email?': type('string.email').describe('Email address of the user'),
          'userId?': type('string').describe('Unique identifier for the user in your database'),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('User identification requires a userId, email or both'),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe('Event identification requires a user, account or both'),
      'metadata?': type({ '[string]': 'string | boolean | number | string' }).describe(
        'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
      ),
      name: 'string',
      'triggeredAt?': type('string').describe(
        'If left blank this defaults to the current datetime',
      ),
    }).describe('Event for a user or an account')['~standard'],
  },
  response: {
    '~standard': type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(type({ message: 'string' }).describe('The message specifies what is done'))['~standard'],
  },
})

export const getTrackingSnippetHandler = defineHandler({
  query: { '~standard': type({ domain: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(type({ data: type({ domain: 'string', snippet: 'string' }).describe('A snippet') }))[
      '~standard'
    ],
  },
})

export const deleteUsersHandler = defineHandler({
  json: {
    '~standard': type({
      identification: type({
        'email?': type('string.email').describe('Email address of the user'),
        'userId?': type('string').describe('Unique identifier for the user in your database'),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe('User identification requires a userId, email or both'),
    }).describe('Delete a user')['~standard'],
  },
  response: {
    '~standard': type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(type({ message: 'string' }).describe('The message specifies what is done'))['~standard'],
  },
})

export const postUsersUpsertHandler = defineHandler({
  json: {
    '~standard': type({
      identification: type({
        'email?': type('string.email').describe('Email address of the user'),
        'userId?': type('string').describe('Unique identifier for the user in your database'),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe('User identification requires a userId, email or both'),
      'properties?': type({ '[string]': 'string | null | boolean | number | string[]' }).describe(
        'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
      ),
    }).describe('Update properties of a user')['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(type({ message: 'string' }).describe('The message specifies what is done')),
    ).and(
      type({
        'rejected?': type({ '[string]': 'string' }).describe(
          'If validation fails, specifies property name and error description',
        ),
      }).describe('Specifies if any warnings occurred when validating the properties'),
    )['~standard'],
  },
})

export const getValidateHandler = defineHandler({
  response: {
    '~standard': type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(type({ data: type({ permissions: 'string[]' }).describe('Validation of API Key') }))[
      '~standard'
    ],
  },
})
