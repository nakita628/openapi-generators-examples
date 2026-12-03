import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const accountsHandler = new Hono()
  .delete(
    '/accounts',
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/upsert',
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/users/add',
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/users/remove',
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
