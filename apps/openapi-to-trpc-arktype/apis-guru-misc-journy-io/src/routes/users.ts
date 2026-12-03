import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const usersRouter = t.router({
  deleteUsers: t.procedure
    .input(
      type({
        identification: type({
          'email?': type('string.email').describe('Email address of the user'),
          'userId?': type('string').describe('Unique identifier for the user in your database'),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('User identification requires a userId, email or both'),
      }).describe('Delete a user'),
    )
    .output(
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(type({ message: 'string' }).describe('The message specifies what is done')),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUpsert: t.procedure
    .input(
      type({
        identification: type({
          'email?': type('string.email').describe('Email address of the user'),
          'userId?': type('string').describe('Unique identifier for the user in your database'),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('User identification requires a userId, email or both'),
        'properties?': type({ '[string]': 'string | null | boolean | number | string[]' }).describe(
          'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        ),
      }).describe('Update properties of a user'),
    )
    .output(
      type(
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
