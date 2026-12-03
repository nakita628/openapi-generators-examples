import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const deleteAccountsHandler = defineHandler({
  json: z
    .object({
      identification: z
        .looseObject({
          accountId: z
            .string()
            .meta({ description: 'Unique identifier for the account in your database' })
            .exactOptional(),
          domain: z
            .string()
            .meta({ description: 'The domain associated with the account (e.g. acme-inc.com)' })
            .exactOptional(),
        })
        .refine((val) => Object.keys(val).length >= 1)
        .meta({ description: 'Account identification requires an accountId, domain or both' }),
    })
    .meta({ description: 'Delete an account' }),
  response: z.intersection(
    z
      .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
      .meta({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }),
    z.object({ message: z.string() }).meta({ description: 'The message specifies what is done' }),
  ),
})

export const postAccountsUpsertHandler = defineHandler({
  json: z
    .object({
      identification: z
        .looseObject({
          accountId: z
            .string()
            .meta({ description: 'Unique identifier for the account in your database' })
            .exactOptional(),
          domain: z
            .string()
            .meta({ description: 'The domain associated with the account (e.g. acme-inc.com)' })
            .exactOptional(),
        })
        .refine((val) => Object.keys(val).length >= 1)
        .meta({ description: 'Account identification requires an accountId, domain or both' }),
      properties: z
        .record(
          z.string(),
          z.xor([z.string().nullable(), z.boolean(), z.number(), z.array(z.string())]),
        )
        .meta({
          description:
            'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        })
        .exactOptional(),
    })
    .meta({ description: 'Update properties and/or members of an account' }),
  response: z.intersection(
    z.intersection(
      z
        .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
        .meta({
          description:
            'The basic response containing the unique ID of the request and the response status',
        }),
      z
        .object({ message: z.string().meta({ examples: ['Account will be created or updated'] }) })
        .meta({ description: 'The message specifies what is done' }),
    ),
    z
      .object({
        rejected: z
          .record(z.string(), z.string())
          .meta({
            description: 'If validation fails, specifies the property name and error message',
            examples: [{ created_at: 'Expected a date but found a boolean.' }],
          })
          .exactOptional(),
      })
      .meta({ description: 'Specifies if any warnings occurred when validating the properties' }),
  ),
})

export const postAccountsUsersAddHandler = defineHandler({
  json: z
    .object({
      account: z
        .looseObject({
          accountId: z
            .string()
            .meta({ description: 'Unique identifier for the account in your database' })
            .exactOptional(),
          domain: z
            .string()
            .meta({ description: 'The domain associated with the account (e.g. acme-inc.com)' })
            .exactOptional(),
        })
        .refine((val) => Object.keys(val).length >= 1)
        .meta({ description: 'Account identification requires an accountId, domain or both' }),
      users: z.array(
        z.object({
          identification: z
            .looseObject({
              email: z.email().meta({ description: 'Email address of the user' }).exactOptional(),
              userId: z
                .string()
                .meta({ description: 'Unique identifier for the user in your database' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'User identification requires a userId, email or both' }),
        }),
      ),
    })
    .meta({ description: 'The identification for user and account' }),
  response: z.intersection(
    z
      .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
      .meta({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }),
    z.object({ message: z.string() }).meta({ description: 'The message specifies what is done' }),
  ),
})

export const postAccountsUsersRemoveHandler = defineHandler({
  json: z
    .object({
      account: z
        .looseObject({
          accountId: z
            .string()
            .meta({ description: 'Unique identifier for the account in your database' })
            .exactOptional(),
          domain: z
            .string()
            .meta({ description: 'The domain associated with the account (e.g. acme-inc.com)' })
            .exactOptional(),
        })
        .refine((val) => Object.keys(val).length >= 1)
        .meta({ description: 'Account identification requires an accountId, domain or both' }),
      users: z.array(
        z.object({
          identification: z
            .looseObject({
              email: z.email().meta({ description: 'Email address of the user' }).exactOptional(),
              userId: z
                .string()
                .meta({ description: 'Unique identifier for the user in your database' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'User identification requires a userId, email or both' }),
        }),
      ),
    })
    .meta({ description: 'The identification for user and account' }),
  response: z.intersection(
    z
      .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
      .meta({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }),
    z.object({ message: z.string() }).meta({ description: 'The message specifies what is done' }),
  ),
})

export const getEventsHandler = defineHandler({
  response: z.intersection(
    z
      .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
      .meta({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }),
    z.object({
      data: z.array(
        z
          .object({
            group: z
              .object({ id: z.string(), name: z.string() })
              .meta({ description: 'Event group details' })
              .exactOptional(),
            id: z.string(),
            name: z.string(),
          })
          .meta({ description: 'Event details' }),
      ),
    }),
  ),
})

export const postEventsHandler = defineHandler({
  json: z
    .object({
      identification: z
        .looseObject({
          account: z
            .looseObject({
              accountId: z
                .string()
                .meta({ description: 'Unique identifier for the account in your database' })
                .exactOptional(),
              domain: z
                .string()
                .meta({ description: 'The domain associated with the account (e.g. acme-inc.com)' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'Account identification requires an accountId, domain or both' })
            .exactOptional(),
          user: z
            .looseObject({
              email: z.email().meta({ description: 'Email address of the user' }).exactOptional(),
              userId: z
                .string()
                .meta({ description: 'Unique identifier for the user in your database' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'User identification requires a userId, email or both' })
            .exactOptional(),
        })
        .refine((val) => Object.keys(val).length >= 1)
        .meta({ description: 'Event identification requires a user, account or both' }),
      metadata: z
        .record(z.string(), z.xor([z.string(), z.boolean(), z.number()]))
        .meta({
          description:
            'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        })
        .exactOptional(),
      name: z.string(),
      triggeredAt: z
        .string()
        .meta({ description: 'If left blank this defaults to the current datetime' })
        .exactOptional(),
    })
    .meta({ description: 'Event for a user or an account' }),
  response: z.intersection(
    z
      .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
      .meta({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }),
    z.object({ message: z.string() }).meta({ description: 'The message specifies what is done' }),
  ),
})

export const postLinkHandler = defineHandler({
  json: z
    .object({
      deviceId: z.string(),
      identification: z
        .looseObject({
          email: z.email().meta({ description: 'Email address of the user' }).exactOptional(),
          userId: z
            .string()
            .meta({ description: 'Unique identifier for the user in your database' })
            .exactOptional(),
        })
        .refine((val) => Object.keys(val).length >= 1)
        .meta({ description: 'User identification requires a userId, email or both' }),
    })
    .meta({ description: 'Link web activity to user' }),
  response: z.intersection(
    z
      .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
      .meta({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }),
    z.object({ message: z.string() }).meta({ description: 'The message specifies what is done' }),
  ),
})

export const getPropertiesAccountsHandler = defineHandler({
  response: z.intersection(
    z
      .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
      .meta({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }),
    z.object({
      data: z.array(
        z
          .object({
            group: z
              .object({ id: z.string(), name: z.string() })
              .meta({ description: 'Property group details' })
              .exactOptional(),
            isComputed: z.boolean(),
            label: z.string(),
            name: z.string(),
          })
          .meta({ description: 'Properties details' }),
      ),
    }),
  ),
})

export const getPropertiesUsersHandler = defineHandler({
  response: z.intersection(
    z
      .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
      .meta({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }),
    z.object({
      data: z.array(
        z
          .object({
            group: z
              .object({ id: z.string(), name: z.string() })
              .meta({ description: 'Property group details' })
              .exactOptional(),
            isComputed: z.boolean(),
            label: z.string(),
            name: z.string(),
          })
          .meta({ description: 'Properties details' }),
      ),
    }),
  ),
})

export const getSegmentsAccountsHandler = defineHandler({
  response: z.intersection(
    z
      .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
      .meta({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }),
    z.object({
      data: z.array(
        z.object({ id: z.string(), name: z.string() }).meta({ description: 'Segment details' }),
      ),
    }),
  ),
})

export const getSegmentsUsersHandler = defineHandler({
  response: z.intersection(
    z
      .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
      .meta({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }),
    z.object({
      data: z.array(
        z.object({ id: z.string(), name: z.string() }).meta({ description: 'Segment details' }),
      ),
    }),
  ),
})

export const postTrackHandler = defineHandler({
  json: z
    .object({
      identification: z
        .looseObject({
          account: z
            .looseObject({
              accountId: z
                .string()
                .meta({ description: 'Unique identifier for the account in your database' })
                .exactOptional(),
              domain: z
                .string()
                .meta({ description: 'The domain associated with the account (e.g. acme-inc.com)' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'Account identification requires an accountId, domain or both' })
            .exactOptional(),
          user: z
            .looseObject({
              email: z.email().meta({ description: 'Email address of the user' }).exactOptional(),
              userId: z
                .string()
                .meta({ description: 'Unique identifier for the user in your database' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'User identification requires a userId, email or both' })
            .exactOptional(),
        })
        .refine((val) => Object.keys(val).length >= 1)
        .meta({ description: 'Event identification requires a user, account or both' }),
      metadata: z
        .record(z.string(), z.xor([z.string(), z.boolean(), z.number(), z.string()]))
        .meta({
          description:
            'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        })
        .exactOptional(),
      name: z.string(),
      triggeredAt: z
        .string()
        .meta({ description: 'If left blank this defaults to the current datetime' })
        .exactOptional(),
    })
    .meta({ description: 'Event for a user or an account' }),
  response: z.intersection(
    z
      .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
      .meta({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }),
    z.object({ message: z.string() }).meta({ description: 'The message specifies what is done' }),
  ),
})

export const getTrackingSnippetHandler = defineHandler({
  query: z.object({ domain: z.string() }),
  response: z.intersection(
    z
      .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
      .meta({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }),
    z.object({
      data: z
        .object({ domain: z.string(), snippet: z.string() })
        .meta({ description: 'A snippet' }),
    }),
  ),
})

export const deleteUsersHandler = defineHandler({
  json: z
    .object({
      identification: z
        .looseObject({
          email: z.email().meta({ description: 'Email address of the user' }).exactOptional(),
          userId: z
            .string()
            .meta({ description: 'Unique identifier for the user in your database' })
            .exactOptional(),
        })
        .refine((val) => Object.keys(val).length >= 1)
        .meta({ description: 'User identification requires a userId, email or both' }),
    })
    .meta({ description: 'Delete a user' }),
  response: z.intersection(
    z
      .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
      .meta({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }),
    z.object({ message: z.string() }).meta({ description: 'The message specifies what is done' }),
  ),
})

export const postUsersUpsertHandler = defineHandler({
  json: z
    .object({
      identification: z
        .looseObject({
          email: z.email().meta({ description: 'Email address of the user' }).exactOptional(),
          userId: z
            .string()
            .meta({ description: 'Unique identifier for the user in your database' })
            .exactOptional(),
        })
        .refine((val) => Object.keys(val).length >= 1)
        .meta({ description: 'User identification requires a userId, email or both' }),
      properties: z
        .record(
          z.string(),
          z.xor([z.string().nullable(), z.boolean(), z.number(), z.array(z.string())]),
        )
        .meta({
          description:
            'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        })
        .exactOptional(),
    })
    .meta({ description: 'Update properties of a user' }),
  response: z.intersection(
    z.intersection(
      z
        .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
        .meta({
          description:
            'The basic response containing the unique ID of the request and the response status',
        }),
      z
        .object({ message: z.string().meta({ examples: ['User will be created or updated'] }) })
        .meta({ description: 'The message specifies what is done' }),
    ),
    z
      .object({
        rejected: z
          .record(z.string(), z.string())
          .meta({
            description: 'If validation fails, specifies property name and error description',
            examples: [{ created_at: 'Expected a date but found a boolean.' }],
          })
          .exactOptional(),
      })
      .meta({ description: 'Specifies if any warnings occurred when validating the properties' }),
  ),
})

export const getValidateHandler = defineHandler({
  response: z.intersection(
    z
      .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
      .meta({
        description:
          'The basic response containing the unique ID of the request and the response status',
      }),
    z.object({
      data: z
        .object({ permissions: z.array(z.string()) })
        .meta({ description: 'Validation of API Key' }),
    }),
  ),
})
