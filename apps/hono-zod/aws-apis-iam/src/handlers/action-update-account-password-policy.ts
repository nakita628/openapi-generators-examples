import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionUpdateAccountPasswordPolicyHandler = new Hono()
  .get(
    '/#Action=UpdateAccountPasswordPolicy',
    sValidator(
      'query',
      z.object({
        MinimumPasswordLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(6).max(128),
          )
          .exactOptional(),
        RequireSymbols: z.stringbool().exactOptional(),
        RequireNumbers: z.stringbool().exactOptional(),
        RequireUppercaseCharacters: z.stringbool().exactOptional(),
        RequireLowercaseCharacters: z.stringbool().exactOptional(),
        AllowUsersToChangePassword: z.stringbool().exactOptional(),
        MaxPasswordAge: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1095),
          )
          .exactOptional(),
        PasswordReusePrevention: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(24),
          )
          .exactOptional(),
        HardExpiry: z.stringbool().exactOptional(),
        Action: z.literal('UpdateAccountPasswordPolicy'),
        Version: z.literal('2010-05-08'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=UpdateAccountPasswordPolicy',
    sValidator(
      'query',
      z.object({
        Action: z.literal('UpdateAccountPasswordPolicy'),
        Version: z.literal('2010-05-08'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
