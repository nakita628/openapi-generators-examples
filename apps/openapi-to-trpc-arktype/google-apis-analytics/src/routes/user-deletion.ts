import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserDeletionRequestSchema } from '../components'

const t = initTRPC.create()

export const userDeletionRouter = t.router({
  postUserDeletionUserDeletionRequestsUpsert: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        'deletionRequestTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('This marks the point in time for which all user data before should be deleted'),
        'firebaseProjectId?': type('string').describe('Firebase Project Id'),
        'id?': type({
          'type?': type('string').describe('Type of user'),
          'userId?': type('string').describe("The User's id"),
        }).describe('User ID.'),
        'kind?': type('string').describe('Value is "analytics#userDeletionRequest".'),
        'propertyId?': type('string').describe('Property ID'),
        'webPropertyId?': type('string').describe('Web property ID of the form UA-XXXXX-YY.'),
      }),
    )
    .output(UserDeletionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
