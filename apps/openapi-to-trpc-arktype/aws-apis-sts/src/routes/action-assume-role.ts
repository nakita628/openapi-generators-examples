import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PolicyDescriptorTypeSchema,
  ProvidedContextSchema,
  TagKeyTypeSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionAssumeRoleRouter = t.router({
  getActionAssumeRole: t.procedure
    .input(
      type({
        RoleArn: type('string')
          .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]+/)
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        RoleSessionName: type('string')
          .and(/[\w+=,.@-]*/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'PolicyArns?': type(PolicyDescriptorTypeSchema).array(),
        'Policy?': type('string')
          .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'DurationSeconds?': 'number.integer >= 900 & number.integer <= 43200',
        'Tags?': type(type(TagSchema).array()).and(type('unknown[] <= 50')),
        'TransitiveTagKeys?': type(type(TagKeyTypeSchema).array()).and(type('unknown[] <= 50')),
        'ExternalId?': type('string')
          .and(/[\w+=,.@:\/-]*/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters')),
        'SerialNumber?': type('string')
          .and(/[\w+=\/:,.@-]*/)
          .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'TokenCode?': type('string')
          .and(/[\d]*/)
          .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters')),
        'SourceIdentity?': type('string')
          .and(/[\w+=,.@-]*/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'ProvidedContexts?': type(type(ProvidedContextSchema).array()).and(type('unknown[] <= 5')),
        Action: "'AssumeRole'",
        Version: "'2011-06-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssumeRole: t.procedure
    .input(type({ Action: "'AssumeRole'", Version: "'2011-06-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
