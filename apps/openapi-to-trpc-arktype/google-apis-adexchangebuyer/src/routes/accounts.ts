import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountSchema, AccountsListSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    )
    .output(AccountsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        id: 'number.integer',
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        id: 'number.integer',
        'confirmUnsafeAccountChange?': 'boolean',
        'applyPretargetingToNonGuaranteedDeals?': type('boolean').describe(
          'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
        ),
        'bidderLocation?': type(
          type({
            'bidProtocol?': type('string').describe(
              'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
            ),
            'maximumQps?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('The maximum queries per second the Ad Exchange will send.'),
            'region?': type('string').describe(
              'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
            ),
            'url?': type('string').describe(
              'The URL to which the Ad Exchange will send bid requests.',
            ),
          }),
        )
          .array()
          .describe('Your bidder locations that have distinct URLs.'),
        'cookieMatchingNid?': type('string').describe(
          'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
        ),
        'cookieMatchingUrl?': type('string').describe(
          'The base URL used in cookie match requests.',
        ),
        'kind?': type('string').describe('Resource type.'),
        'maximumActiveCreatives?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
        ),
        'maximumTotalQps?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
        ),
        'numberActiveCreatives?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The number of creatives that this account inserted or bid with in the last 30 days.',
        ),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        id: 'number.integer',
        'confirmUnsafeAccountChange?': 'boolean',
        'applyPretargetingToNonGuaranteedDeals?': type('boolean').describe(
          'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
        ),
        'bidderLocation?': type(
          type({
            'bidProtocol?': type('string').describe(
              'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
            ),
            'maximumQps?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('The maximum queries per second the Ad Exchange will send.'),
            'region?': type('string').describe(
              'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
            ),
            'url?': type('string').describe(
              'The URL to which the Ad Exchange will send bid requests.',
            ),
          }),
        )
          .array()
          .describe('Your bidder locations that have distinct URLs.'),
        'cookieMatchingNid?': type('string').describe(
          'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
        ),
        'cookieMatchingUrl?': type('string').describe(
          'The base URL used in cookie match requests.',
        ),
        'kind?': type('string').describe('Resource type.'),
        'maximumActiveCreatives?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
        ),
        'maximumTotalQps?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
        ),
        'numberActiveCreatives?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The number of creatives that this account inserted or bid with in the last 30 days.',
        ),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
