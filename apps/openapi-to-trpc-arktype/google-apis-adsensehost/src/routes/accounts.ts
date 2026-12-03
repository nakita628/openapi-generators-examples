import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountSchema,
  AccountsSchema,
  AdClientSchema,
  AdClientsSchema,
  AdCodeSchema,
  AdStyleSchema,
  AdUnitSchema,
  AdUnitsSchema,
  ReportSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        filterAdClientId: 'string[]',
      }),
    )
    .output(AccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclients: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 10000',
        'pageToken?': 'string',
      }),
    )
    .output(AdClientsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientId: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        adClientId: 'string',
      }),
    )
    .output(AdClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdAdunits: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        adClientId: 'string',
        'includeInactive?': 'boolean',
        'maxResults?': 'number.integer >= 0 & number.integer <= 10000',
        'pageToken?': 'string',
      }),
    )
    .output(AdUnitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdAdclientsAdClientIdAdunits: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        adClientId: 'string',
        'code?': type('string').describe(
          'Identity code of this ad unit, not necessarily unique across ad clients.',
        ),
        'contentAdsSettings?': type({
          'backupOption?': type({
            'color?': type('string').describe(
              'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
            ),
            'type?': type('string').describe(
              'Type of the backup option. Possible values are BLANK, COLOR and URL.',
            ),
            'url?': type('string').describe('URL to use when type is set to URL.'),
          }).describe('The backup option to be used in instances where no ad is available.'),
          'size?': type('string').describe(
            'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
          ),
          'type?': type('string').describe(
            'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
          ),
        }).describe(
          'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
        ),
        'customStyle?': AdStyleSchema.describe(
          'Custom style information specific to this ad unit.',
        ),
        'id?': type('string').describe(
          'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
        ),
        'kind?': type('string').describe(
          'Kind of resource this is, in this case adsensehost#adUnit.',
        ),
        'mobileContentAdsSettings?': type({
          'markupLanguage?': type('string').describe(
            'The markup language to use for this ad unit.',
          ),
          'scriptingLanguage?': type('string').describe(
            'The scripting language to use for this ad unit.',
          ),
          'size?': type('string').describe('Size of this ad unit.'),
          'type?': type('string').describe('Type of this ad unit.'),
        }).describe('Settings specific to WAP mobile content ads (AFMC - deprecated).'),
        'name?': type('string').describe('Name of this ad unit.'),
        'status?': type('string').describe(
          'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
        ),
      }),
    )
    .output(AdUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdAdclientsAdClientIdAdunits: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        adClientId: 'string',
        'code?': type('string').describe(
          'Identity code of this ad unit, not necessarily unique across ad clients.',
        ),
        'contentAdsSettings?': type({
          'backupOption?': type({
            'color?': type('string').describe(
              'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
            ),
            'type?': type('string').describe(
              'Type of the backup option. Possible values are BLANK, COLOR and URL.',
            ),
            'url?': type('string').describe('URL to use when type is set to URL.'),
          }).describe('The backup option to be used in instances where no ad is available.'),
          'size?': type('string').describe(
            'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
          ),
          'type?': type('string').describe(
            'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
          ),
        }).describe(
          'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
        ),
        'customStyle?': AdStyleSchema.describe(
          'Custom style information specific to this ad unit.',
        ),
        'id?': type('string').describe(
          'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
        ),
        'kind?': type('string').describe(
          'Kind of resource this is, in this case adsensehost#adUnit.',
        ),
        'mobileContentAdsSettings?': type({
          'markupLanguage?': type('string').describe(
            'The markup language to use for this ad unit.',
          ),
          'scriptingLanguage?': type('string').describe(
            'The scripting language to use for this ad unit.',
          ),
          'size?': type('string').describe('Size of this ad unit.'),
          'type?': type('string').describe('Type of this ad unit.'),
        }).describe('Settings specific to WAP mobile content ads (AFMC - deprecated).'),
        'name?': type('string').describe('Name of this ad unit.'),
        'status?': type('string').describe(
          'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
        ),
      }),
    )
    .output(AdUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdAdclientsAdClientIdAdunits: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        adClientId: 'string',
        adUnitId: 'string',
        'code?': type('string').describe(
          'Identity code of this ad unit, not necessarily unique across ad clients.',
        ),
        'contentAdsSettings?': type({
          'backupOption?': type({
            'color?': type('string').describe(
              'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
            ),
            'type?': type('string').describe(
              'Type of the backup option. Possible values are BLANK, COLOR and URL.',
            ),
            'url?': type('string').describe('URL to use when type is set to URL.'),
          }).describe('The backup option to be used in instances where no ad is available.'),
          'size?': type('string').describe(
            'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
          ),
          'type?': type('string').describe(
            'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
          ),
        }).describe(
          'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
        ),
        'customStyle?': AdStyleSchema.describe(
          'Custom style information specific to this ad unit.',
        ),
        'id?': type('string').describe(
          'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
        ),
        'kind?': type('string').describe(
          'Kind of resource this is, in this case adsensehost#adUnit.',
        ),
        'mobileContentAdsSettings?': type({
          'markupLanguage?': type('string').describe(
            'The markup language to use for this ad unit.',
          ),
          'scriptingLanguage?': type('string').describe(
            'The scripting language to use for this ad unit.',
          ),
          'size?': type('string').describe('Size of this ad unit.'),
          'type?': type('string').describe('Type of this ad unit.'),
        }).describe('Settings specific to WAP mobile content ads (AFMC - deprecated).'),
        'name?': type('string').describe('Name of this ad unit.'),
        'status?': type('string').describe(
          'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
        ),
      }),
    )
    .output(AdUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        adClientId: 'string',
        adUnitId: 'string',
      }),
    )
    .output(AdUnitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        adClientId: 'string',
        adUnitId: 'string',
      }),
    )
    .output(AdUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcode: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        adClientId: 'string',
        adUnitId: 'string',
        'hostCustomChannelId?': 'string[]',
      }),
    )
    .output(AdCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdReports: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        startDate: 'string',
        endDate: 'string',
        'dimension?': 'string[]',
        'filter?': 'string[]',
        'locale?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 50000',
        'metric?': 'string[]',
        'sort?': 'string[]',
        'startIndex?': 'number.integer >= 0 & number.integer <= 5000',
      }),
    )
    .output(ReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
