import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const accountsHandler = new Hono()
  .delete(
    '/accounts',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
            .annotate({
              description: 'Account identification requires an accountId, domain or both',
            }),
        }).annotate({ description: 'Delete an account' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/upsert',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
            .annotate({
              description: 'Account identification requires an accountId, domain or both',
            }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/users/add',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
            .annotate({
              description: 'Account identification requires an accountId, domain or both',
            }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/users/remove',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
            .annotate({
              description: 'Account identification requires an accountId, domain or both',
            }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
