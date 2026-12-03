import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssetSchema,
  BulkCheckResponseSchema,
  CheckResponseSchema,
  ListResponseSchema,
  StatementTemplateSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1AssetlinksBulkCheck: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'allowGoogleInternalDataSources?': type('boolean').describe(
          'Same configuration as in Check request, all statements checks will use same configurations.',
        ),
        'defaultRelation?': type('string').describe(
          'If specified, will be used in any given template statement that doesn’t specify a relation.',
        ),
        'defaultSource?': AssetSchema.describe(
          'If specified, will be used in any given template statement that doesn’t specify a source.',
        ),
        'defaultTarget?': AssetSchema.describe(
          'If specified, will be used in any given template statement that doesn’t specify a target.',
        ),
        'skipCacheLookup?': type('boolean').describe(
          'Same configuration as in Check request, all statements checks will use same configurations.',
        ),
        'statements?': type(StatementTemplateSchema)
          .array()
          .describe(
            'List of statements to check. For each statement, you can omit a field if the corresponding default_* field below was supplied. Minimum 1 statement; maximum 1,000 statements. Any additional statements will be ignored.',
          ),
      }),
    )
    .output(BulkCheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetlinksCheck: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'relation?': 'string',
        'source.androidApp.certificate.sha256Fingerprint?': 'string',
        'source.androidApp.packageName?': 'string',
        'source.web.site?': 'string',
        'target.androidApp.certificate.sha256Fingerprint?': 'string',
        'target.androidApp.packageName?': 'string',
        'target.web.site?': 'string',
      }),
    )
    .output(CheckResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatementsList: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'relation?': 'string',
        'source.androidApp.certificate.sha256Fingerprint?': 'string',
        'source.androidApp.packageName?': 'string',
        'source.web.site?': 'string',
      }),
    )
    .output(ListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
