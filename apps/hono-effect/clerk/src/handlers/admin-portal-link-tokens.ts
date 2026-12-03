import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const adminPortalLinkTokensHandler = new Hono()
  .post(
    '/admin_portal_link_tokens',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            organization_id: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^org_\w{27}$/)),
            ),
            it_contact_id: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
            scopes: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              ),
            ),
            seconds_until_expiration: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThan(0),
              Schema.isLessThanOrEqualTo(86400),
            ).pipe(Schema.withDecodingDefault(Effect.succeed(3600))),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['organization_id', 'it_contact_id', 'scopes', 'seconds_until_expiration'].includes(
                key,
              ),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin_portal_link_tokens/:adminPortalLinkTokenID/revoke',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adminPortalLinkTokenID: Schema.String.check(Schema.isPattern(/^aplt_[0-9A-Fa-f]{32}$/)),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ revocation_reason: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['revocation_reason'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
