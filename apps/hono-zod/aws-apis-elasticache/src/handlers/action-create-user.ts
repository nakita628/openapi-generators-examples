import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagSchema, StringSchema, InputAuthenticationTypeSchema } from '../components'

export const actionCreateUserHandler = new Hono()
  .get(
    '/#Action=CreateUser',
    sValidator(
      'query',
      z.object({
        UserId: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
          .min(1),
        UserName: z.string().min(1),
        Engine: z.string().regex(/[a-zA-Z]*/),
        Passwords: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema).min(1),
          )
          .exactOptional(),
        AccessString: z.string().regex(/.*\S.*/),
        NoPasswordRequired: z.stringbool().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        AuthenticationMode: z
          .object({
            Type: z
              .intersection(
                InputAuthenticationTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
                  }),
              )
              .exactOptional(),
            Passwords: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(StringSchema).min(1),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the authentication mode to use.' })
          .exactOptional(),
        Action: z.literal('CreateUser'),
        Version: z.literal('2015-02-02'),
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
    '/#Action=CreateUser',
    sValidator(
      'query',
      z.object({ Action: z.literal('CreateUser'), Version: z.literal('2015-02-02') }),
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
