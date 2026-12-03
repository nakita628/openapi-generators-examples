import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagSchema, StringSchema, InputAuthenticationTypeSchema } from '../components'

export const actionCreateUserHandler = new Hono()
  .get(
    '/#Action=CreateUser',
    sValidator(
      'query',
      v.object({
        UserId: v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z0-9\-]*/), v.minCodePoints(1)),
        UserName: v.pipe(v.string(), v.minCodePoints(1)),
        Engine: v.pipe(v.string(), v.regex(/[a-zA-Z]*/)),
        Passwords: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
            v.minLength(1),
          ),
        ),
        AccessString: v.pipe(v.string(), v.regex(/.*\S.*/)),
        NoPasswordRequired: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        AuthenticationMode: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Type: v.intersect([
                  InputAuthenticationTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
                    ),
                  ),
                ]),
                Passwords: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(StringSchema),
                    v.minLength(1),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Specifies the authentication mode to use.'),
          ),
        ),
        Action: v.literal('CreateUser'),
        Version: v.literal('2015-02-02'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateUser',
    sValidator(
      'query',
      v.object({ Action: v.literal('CreateUser'), Version: v.literal('2015-02-02') }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
