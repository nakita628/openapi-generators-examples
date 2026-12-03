import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accountsHandler = new Hono()
  .delete(
    '/accounts',
    sValidator(
      'json',
      z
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/upsert',
    sValidator(
      'json',
      z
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/users/add',
    sValidator(
      'json',
      z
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
                  email: z
                    .email()
                    .meta({ description: 'Email address of the user' })
                    .exactOptional(),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/users/remove',
    sValidator(
      'json',
      z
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
                  email: z
                    .email()
                    .meta({ description: 'Email address of the user' })
                    .exactOptional(),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
