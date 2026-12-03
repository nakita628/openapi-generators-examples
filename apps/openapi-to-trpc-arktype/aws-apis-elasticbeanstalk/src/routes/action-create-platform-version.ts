import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConfigurationOptionSettingSchema,
  S3BucketSchema,
  S3KeySchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreatePlatformVersionRouter = t.router({
  getActionCreatePlatformVersion: t.procedure
    .input(
      type({
        PlatformName: 'string',
        PlatformVersion: 'string',
        PlatformDefinitionBundle: type({
          'S3Bucket?': type(S3BucketSchema).and(
            type('unknown').describe('The Amazon S3 bucket where the data is located.'),
          ),
          'S3Key?': type(S3KeySchema).and(
            type('unknown').describe('The Amazon S3 key where the data is located.'),
          ),
        }).describe('The bucket and key of an item stored in Amazon S3.'),
        'EnvironmentName?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'OptionSettings?': type(ConfigurationOptionSettingSchema).array(),
        'Tags?': type(TagSchema).array(),
        Action: "'CreatePlatformVersion'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreatePlatformVersion: t.procedure
    .input(type({ Action: "'CreatePlatformVersion'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
