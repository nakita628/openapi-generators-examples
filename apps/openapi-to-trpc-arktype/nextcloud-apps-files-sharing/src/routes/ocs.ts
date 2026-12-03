import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeletedShareSchema,
  OCSMetaSchema,
  RemoteShareSchema,
  ShareSchema,
  ShareesRecommendedResultSchema,
  ShareesSearchResultSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsFilesSharingApiV1Shares: t.procedure
    .input(
      type({
        'shared_with_me?': 'string',
        'reshares?': 'string',
        'subfiles?': 'string',
        'path?': 'string',
        'include_tags?': 'string',
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesSharingApiV1Shares: t.procedure
    .input(
      type({
        'path?': type('string | null').describe('Path of the share'),
        'permissions?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Permissions for the share'),
        'shareType?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Type of the share'),
        'shareWith?': type('string | null').describe('The entity this should be shared with'),
        'publicUpload?': type("'true' | 'false' | null").describe(
          'If public uploading is allowed (deprecated)',
        ),
        'password?': type('string').describe('Password for the share'),
        'sendPasswordByTalk?': type('string | null').describe(
          'Send the password for the share over Talk',
        ),
        'expireDate?': type('string | null').describe(
          "The expiry date of the share in the user's timezone at 00:00. If $expireDate is not supplied or set to `null`, the system default will be used.",
        ),
        'note?': type('string').describe('Note for the share'),
        'label?': type('string').describe('Label for the share (only used in link and email)'),
        'attributes?': type('string | null').describe('Additional attributes for the share'),
        'sendMail?': type("'false' | 'true' | null").describe('Send a mail to the recipient'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1SharesInherited: t.procedure
    .input(type({ path: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1SharesPending: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1SharesId: t.procedure
    .input(type({ id: 'string', 'include_tags?': 'boolean' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsFilesSharingApiV1SharesId: t.procedure
    .input(
      type({
        id: 'string',
        'permissions?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('New permissions'),
        'password?': type('string | null').describe('New password'),
        'sendPasswordByTalk?': type('string | null').describe(
          'New condition if the password should be send over Talk',
        ),
        'publicUpload?': type('string | null').describe(
          'New condition if public uploading is allowed',
        ),
        'expireDate?': type('string | null').describe('New expiry date'),
        'note?': type('string | null').describe('New note'),
        'label?': type('string | null').describe('New label'),
        'hideDownload?': type('string | null').describe(
          'New condition if the download should be hidden',
        ),
        'attributes?': type('string | null').describe('New additional attributes'),
        'sendMail?': type('string | null').describe(
          'if the share should be send by mail. Considering the share already exists, no mail will be send after the share is updated. You will have to use the sendMail action to send the mail.',
        ),
        'token?': type('string | null').describe('New token'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsFilesSharingApiV1SharesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesSharingApiV1SharesIdSendEmail: t.procedure
    .input(
      type({
        id: 'string',
        'password?': type('string').describe(
          'the password to check against. Necessary for password protected shares.',
        ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesSharingApiV1SharesPendingId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1Deletedshares: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(DeletedShareSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesSharingApiV1DeletedsharesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1Sharees: t.procedure
    .input(
      type({
        'search?': 'string',
        'itemType?': 'string | null',
        'page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'perPage?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'shareType?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or(
            type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            ).array(),
          ),
        ).or('null'),
        'lookup?': 'boolean',
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareesSearchResultSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1ShareesRecommended: t.procedure
    .input(
      type({
        itemType: 'string',
        'shareType?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or(
            type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            ).array(),
          ),
        ).or('null'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareesRecommendedResultSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1RemoteShares: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(RemoteShareSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1RemoteSharesPending: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(RemoteShareSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1RemoteSharesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RemoteShareSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1Token: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ token: 'string' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
