import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  postOcsV2PhpAppsUserLdapApiV1Config: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ configID: 'string' }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUserLdapApiV1ConfigConfigID: t.procedure
    .input(type({ configID: type('string').and(/^.*$/), 'showPassword?': 'boolean' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type({}) }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsUserLdapApiV1ConfigConfigID: t.procedure
    .input(
      type({
        configID: type('string').and(/^.*$/),
        configData: type({ '[string]': type({}) }).describe('New config'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type({}) }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsUserLdapApiV1ConfigConfigID: t.procedure
    .input(type({ configID: type('string').and(/^.*$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsUserLdapApiV1ConfigConfigIDTest: t.procedure
    .input(type({ configID: type('string').and(/^.*$/) }))
    .output(
      type({
        ocs: type({ meta: OCSMetaSchema, data: type({ success: 'boolean', message: 'string' }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsUserLdapApiV1ConfigConfigIDCopy: t.procedure
    .input(type({ configID: type('string').and(/^.*$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ configID: 'string' }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsUserLdapApiV1WizardConfigIDWizardAction: t.procedure
    .input(
      type({
        configID: 'string',
        wizardAction: 'string',
        'loginName?': type('string | null').describe('Login name to test for testLoginName action'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            changes: type({
              '[string]': type(
                type(
                  type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  ).or('string'),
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
              ).or('string[]'),
            }),
            'options?': type({ '[string]': 'string[]' }),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsUserLdapApiV1WizardClearMappings: t.procedure
    .input(
      type({
        subject: type("'user' | 'group'").describe('Whether to clear group or user mappings'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
