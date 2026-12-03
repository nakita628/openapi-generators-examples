import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeviceIdSchema,
  EntityIdentifierSchema,
  ListMobileDeviceAccessOverridesResponseSchema,
  OrganizationIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListMobileDeviceAccessOverridesRouter = t.router({
  postXAmzTargetWorkMailServiceListMobileDeviceAccessOverrides: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        OrganizationId: type(OrganizationIdSchema).and(
          type('unknown').describe(
            'The WorkMail organization under which to list mobile device access overrides.',
          ),
        ),
        'UserId?': type(EntityIdentifierSchema).and(
          type('unknown').describe(
            '<p>The WorkMail user under which you list the mobile device access overrides. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
          ),
        ),
        'DeviceId?': type(DeviceIdSchema).and(
          type('unknown').describe('The mobile device to which the access override applies.'),
        ),
      }),
    )
    .output(ListMobileDeviceAccessOverridesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
