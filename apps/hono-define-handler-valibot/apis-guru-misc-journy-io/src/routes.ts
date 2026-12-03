import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const deleteAccountsHandler = defineHandler({
  json: v.pipe(
    v.object({
      identification: v.pipe(
        v.pipe(
          v.partial(
            v.looseObject({
              accountId: v.pipe(
                v.string(),
                v.description('Unique identifier for the account in your database'),
              ),
              domain: v.pipe(
                v.string(),
                v.description('The domain associated with the account (e.g. acme-inc.com)'),
              ),
            }),
          ),
          v.check((input) => Object.keys(input).length >= 1),
        ),
        v.description('Account identification requires an accountId, domain or both'),
      ),
    }),
    v.description('Delete an account'),
  ),
  response: v.intersect([
    v.pipe(
      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
      v.description(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ),
    v.pipe(v.object({ message: v.string() }), v.description('The message specifies what is done')),
  ]),
})

export const postAccountsUpsertHandler = defineHandler({
  json: v.pipe(
    v.object({
      identification: v.pipe(
        v.pipe(
          v.partial(
            v.looseObject({
              accountId: v.pipe(
                v.string(),
                v.description('Unique identifier for the account in your database'),
              ),
              domain: v.pipe(
                v.string(),
                v.description('The domain associated with the account (e.g. acme-inc.com)'),
              ),
            }),
          ),
          v.check((input) => Object.keys(input).length >= 1),
        ),
        v.description('Account identification requires an accountId, domain or both'),
      ),
      properties: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.union([v.nullable(v.string()), v.boolean(), v.number(), v.array(v.string())]),
          ),
          v.description(
            'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
          ),
        ),
      ),
    }),
    v.description('Update properties and/or members of an account'),
  ),
  response: v.intersect([
    v.pipe(
      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
      v.description(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ),
    v.pipe(
      v.object({
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ['Account will be created or updated'] }),
        ),
      }),
      v.description('The message specifies what is done'),
    ),
    v.pipe(
      v.partial(
        v.object({
          rejected: v.pipe(
            v.record(v.string(), v.string()),
            v.description('If validation fails, specifies the property name and error message'),
            v.metadata({ examples: [{ created_at: 'Expected a date but found a boolean.' }] }),
          ),
        }),
      ),
      v.description('Specifies if any warnings occurred when validating the properties'),
    ),
  ]),
})

export const postAccountsUsersAddHandler = defineHandler({
  json: v.pipe(
    v.object({
      account: v.pipe(
        v.pipe(
          v.partial(
            v.looseObject({
              accountId: v.pipe(
                v.string(),
                v.description('Unique identifier for the account in your database'),
              ),
              domain: v.pipe(
                v.string(),
                v.description('The domain associated with the account (e.g. acme-inc.com)'),
              ),
            }),
          ),
          v.check((input) => Object.keys(input).length >= 1),
        ),
        v.description('Account identification requires an accountId, domain or both'),
      ),
      users: v.array(
        v.object({
          identification: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description('Email address of the user'),
                  ),
                  userId: v.pipe(
                    v.string(),
                    v.description('Unique identifier for the user in your database'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('User identification requires a userId, email or both'),
          ),
        }),
      ),
    }),
    v.description('The identification for user and account'),
  ),
  response: v.intersect([
    v.pipe(
      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
      v.description(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ),
    v.pipe(v.object({ message: v.string() }), v.description('The message specifies what is done')),
  ]),
})

export const postAccountsUsersRemoveHandler = defineHandler({
  json: v.pipe(
    v.object({
      account: v.pipe(
        v.pipe(
          v.partial(
            v.looseObject({
              accountId: v.pipe(
                v.string(),
                v.description('Unique identifier for the account in your database'),
              ),
              domain: v.pipe(
                v.string(),
                v.description('The domain associated with the account (e.g. acme-inc.com)'),
              ),
            }),
          ),
          v.check((input) => Object.keys(input).length >= 1),
        ),
        v.description('Account identification requires an accountId, domain or both'),
      ),
      users: v.array(
        v.object({
          identification: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description('Email address of the user'),
                  ),
                  userId: v.pipe(
                    v.string(),
                    v.description('Unique identifier for the user in your database'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('User identification requires a userId, email or both'),
          ),
        }),
      ),
    }),
    v.description('The identification for user and account'),
  ),
  response: v.intersect([
    v.pipe(
      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
      v.description(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ),
    v.pipe(v.object({ message: v.string() }), v.description('The message specifies what is done')),
  ]),
})

export const getEventsHandler = defineHandler({
  response: v.intersect([
    v.pipe(
      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
      v.description(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ),
    v.object({
      data: v.array(
        v.pipe(
          v.object({
            group: v.optional(
              v.pipe(
                v.object({ id: v.string(), name: v.string() }),
                v.description('Event group details'),
              ),
            ),
            id: v.string(),
            name: v.string(),
          }),
          v.description('Event details'),
        ),
      ),
    }),
  ]),
})

export const postEventsHandler = defineHandler({
  json: v.pipe(
    v.object({
      identification: v.pipe(
        v.pipe(
          v.partial(
            v.looseObject({
              account: v.pipe(
                v.pipe(
                  v.partial(
                    v.looseObject({
                      accountId: v.pipe(
                        v.string(),
                        v.description('Unique identifier for the account in your database'),
                      ),
                      domain: v.pipe(
                        v.string(),
                        v.description('The domain associated with the account (e.g. acme-inc.com)'),
                      ),
                    }),
                  ),
                  v.check((input) => Object.keys(input).length >= 1),
                ),
                v.description('Account identification requires an accountId, domain or both'),
              ),
              user: v.pipe(
                v.pipe(
                  v.partial(
                    v.looseObject({
                      email: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description('Email address of the user'),
                      ),
                      userId: v.pipe(
                        v.string(),
                        v.description('Unique identifier for the user in your database'),
                      ),
                    }),
                  ),
                  v.check((input) => Object.keys(input).length >= 1),
                ),
                v.description('User identification requires a userId, email or both'),
              ),
            }),
          ),
          v.check((input) => Object.keys(input).length >= 1),
        ),
        v.description('Event identification requires a user, account or both'),
      ),
      metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.union([v.string(), v.boolean(), v.number()])),
          v.description(
            'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
          ),
        ),
      ),
      name: v.string(),
      triggeredAt: v.optional(
        v.pipe(v.string(), v.description('If left blank this defaults to the current datetime')),
      ),
    }),
    v.description('Event for a user or an account'),
  ),
  response: v.intersect([
    v.pipe(
      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
      v.description(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ),
    v.pipe(v.object({ message: v.string() }), v.description('The message specifies what is done')),
  ]),
})

export const postLinkHandler = defineHandler({
  json: v.pipe(
    v.object({
      deviceId: v.string(),
      identification: v.pipe(
        v.pipe(
          v.partial(
            v.looseObject({
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email address of the user'),
              ),
              userId: v.pipe(
                v.string(),
                v.description('Unique identifier for the user in your database'),
              ),
            }),
          ),
          v.check((input) => Object.keys(input).length >= 1),
        ),
        v.description('User identification requires a userId, email or both'),
      ),
    }),
    v.description('Link web activity to user'),
  ),
  response: v.intersect([
    v.pipe(
      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
      v.description(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ),
    v.pipe(v.object({ message: v.string() }), v.description('The message specifies what is done')),
  ]),
})

export const getPropertiesAccountsHandler = defineHandler({
  response: v.intersect([
    v.pipe(
      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
      v.description(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ),
    v.object({
      data: v.array(
        v.pipe(
          v.object({
            group: v.optional(
              v.pipe(
                v.object({ id: v.string(), name: v.string() }),
                v.description('Property group details'),
              ),
            ),
            isComputed: v.boolean(),
            label: v.string(),
            name: v.string(),
          }),
          v.description('Properties details'),
        ),
      ),
    }),
  ]),
})

export const getPropertiesUsersHandler = defineHandler({
  response: v.intersect([
    v.pipe(
      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
      v.description(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ),
    v.object({
      data: v.array(
        v.pipe(
          v.object({
            group: v.optional(
              v.pipe(
                v.object({ id: v.string(), name: v.string() }),
                v.description('Property group details'),
              ),
            ),
            isComputed: v.boolean(),
            label: v.string(),
            name: v.string(),
          }),
          v.description('Properties details'),
        ),
      ),
    }),
  ]),
})

export const getSegmentsAccountsHandler = defineHandler({
  response: v.intersect([
    v.pipe(
      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
      v.description(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ),
    v.object({
      data: v.array(
        v.pipe(v.object({ id: v.string(), name: v.string() }), v.description('Segment details')),
      ),
    }),
  ]),
})

export const getSegmentsUsersHandler = defineHandler({
  response: v.intersect([
    v.pipe(
      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
      v.description(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ),
    v.object({
      data: v.array(
        v.pipe(v.object({ id: v.string(), name: v.string() }), v.description('Segment details')),
      ),
    }),
  ]),
})

export const postTrackHandler = defineHandler({
  json: v.pipe(
    v.object({
      identification: v.pipe(
        v.pipe(
          v.partial(
            v.looseObject({
              account: v.pipe(
                v.pipe(
                  v.partial(
                    v.looseObject({
                      accountId: v.pipe(
                        v.string(),
                        v.description('Unique identifier for the account in your database'),
                      ),
                      domain: v.pipe(
                        v.string(),
                        v.description('The domain associated with the account (e.g. acme-inc.com)'),
                      ),
                    }),
                  ),
                  v.check((input) => Object.keys(input).length >= 1),
                ),
                v.description('Account identification requires an accountId, domain or both'),
              ),
              user: v.pipe(
                v.pipe(
                  v.partial(
                    v.looseObject({
                      email: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description('Email address of the user'),
                      ),
                      userId: v.pipe(
                        v.string(),
                        v.description('Unique identifier for the user in your database'),
                      ),
                    }),
                  ),
                  v.check((input) => Object.keys(input).length >= 1),
                ),
                v.description('User identification requires a userId, email or both'),
              ),
            }),
          ),
          v.check((input) => Object.keys(input).length >= 1),
        ),
        v.description('Event identification requires a user, account or both'),
      ),
      metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.union([v.string(), v.boolean(), v.number(), v.string()])),
          v.description(
            'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
          ),
        ),
      ),
      name: v.string(),
      triggeredAt: v.optional(
        v.pipe(v.string(), v.description('If left blank this defaults to the current datetime')),
      ),
    }),
    v.description('Event for a user or an account'),
  ),
  response: v.intersect([
    v.pipe(
      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
      v.description(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ),
    v.pipe(v.object({ message: v.string() }), v.description('The message specifies what is done')),
  ]),
})

export const getTrackingSnippetHandler = defineHandler({
  query: v.object({ domain: v.string() }),
  response: v.intersect([
    v.pipe(
      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
      v.description(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ),
    v.object({
      data: v.pipe(
        v.object({ domain: v.string(), snippet: v.string() }),
        v.description('A snippet'),
      ),
    }),
  ]),
})

export const deleteUsersHandler = defineHandler({
  json: v.pipe(
    v.object({
      identification: v.pipe(
        v.pipe(
          v.partial(
            v.looseObject({
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email address of the user'),
              ),
              userId: v.pipe(
                v.string(),
                v.description('Unique identifier for the user in your database'),
              ),
            }),
          ),
          v.check((input) => Object.keys(input).length >= 1),
        ),
        v.description('User identification requires a userId, email or both'),
      ),
    }),
    v.description('Delete a user'),
  ),
  response: v.intersect([
    v.pipe(
      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
      v.description(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ),
    v.pipe(v.object({ message: v.string() }), v.description('The message specifies what is done')),
  ]),
})

export const postUsersUpsertHandler = defineHandler({
  json: v.pipe(
    v.object({
      identification: v.pipe(
        v.pipe(
          v.partial(
            v.looseObject({
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email address of the user'),
              ),
              userId: v.pipe(
                v.string(),
                v.description('Unique identifier for the user in your database'),
              ),
            }),
          ),
          v.check((input) => Object.keys(input).length >= 1),
        ),
        v.description('User identification requires a userId, email or both'),
      ),
      properties: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.union([v.nullable(v.string()), v.boolean(), v.number(), v.array(v.string())]),
          ),
          v.description(
            'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
          ),
        ),
      ),
    }),
    v.description('Update properties of a user'),
  ),
  response: v.intersect([
    v.pipe(
      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
      v.description(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ),
    v.pipe(
      v.object({
        message: v.pipe(v.string(), v.metadata({ examples: ['User will be created or updated'] })),
      }),
      v.description('The message specifies what is done'),
    ),
    v.pipe(
      v.partial(
        v.object({
          rejected: v.pipe(
            v.record(v.string(), v.string()),
            v.description('If validation fails, specifies property name and error description'),
            v.metadata({ examples: [{ created_at: 'Expected a date but found a boolean.' }] }),
          ),
        }),
      ),
      v.description('Specifies if any warnings occurred when validating the properties'),
    ),
  ]),
})

export const getValidateHandler = defineHandler({
  response: v.intersect([
    v.pipe(
      v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
      v.description(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ),
    v.object({
      data: v.pipe(
        v.object({ permissions: v.array(v.string()) }),
        v.description('Validation of API Key'),
      ),
    }),
  ]),
})
