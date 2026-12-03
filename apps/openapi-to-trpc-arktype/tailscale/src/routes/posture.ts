import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PostureIntegrationSchema } from '../components'

const t = initTRPC.create()

export const postureRouter = t.router({
  getPostureIntegrationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(PostureIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePostureIntegrationsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPostureIntegrationsId: t.procedure
    .input(
      type({
        id: 'string',
        'provider?': type(
          "'falcon' | 'intune' | 'jamfpro' | 'kandji' | 'kolide' | 'sentinelone'",
        ).describe(
          'The device posture provider.\n\nRequired on POST requests, ignored on PATCH requests.\n',
        ),
        'cloudId?': type('string').describe(
          "Identifies which of the provider's clouds to integrate with.\n\n- For CrowdStrike Falcon, it will be one of `us-1`, `us-2`, `eu-1` or `us-gov`.\n- For Microsoft Intune, it will be one of `global` or `us-gov`. \n- For Jamf Pro, Kandji and Sentinel One, it is the FQDN of your subdomain, for example `mydomain.sentinelone.net`.\n- For Kolide, this is left blank.\n",
        ),
        'clientId?': type('string').describe(
          "Unique identifier for your client.\n\n- For Microsoft Intune, it will be your application's UUID.\n- For CrowdStrike Falcon and Jamf Pro, it will be your client id.\n- For Kandji, Kolide and Sentinel One, this is left blank.\n",
        ),
        'tenantId?': type('string').describe(
          'The Microsoft Intune directory (tenant) ID. For other providers, this is left blank.',
        ),
        'clientSecret?': type('string').describe(
          'The secret (auth key, token, etc.) used to authenticate with the provider.\n\nRequired when creating a new integration, may be omitted when updating an existing integration, in which case we retain the existing password.\n',
        ),
        'configUpdated?': type('string').describe(
          'Timestamp of the last time this configuration was updated, in RFC 3339 format.',
        ),
        'status?': type({
          'lastSync?': type('string').describe(
            'Timestamp of the last synchronization with the device posture provider, in RFC 3339 format.',
          ),
          'error?': type('string').describe(
            'If the last synchronization failed, this shows the error message associated with the failed synchronization.',
          ),
          'providerHostCount?': type('number.integer').describe(
            'The number of devices known to the provider.',
          ),
          'matchedCount?': type('number.integer').describe(
            'The number of Tailscale nodes that were matched with provider.',
          ),
          'possibleMatchedCount?': type('number.integer').describe(
            'The number of Tailscale nodes with identifiers for matching.',
          ),
        }).describe('Most recent status for this integration.'),
      }),
    )
    .output(PostureIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
