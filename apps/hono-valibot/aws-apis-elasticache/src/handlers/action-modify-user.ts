import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StringSchema, InputAuthenticationTypeSchema } from '../components'

export const actionModifyUserHandler = new Hono()
  .get(
    '/#Action=ModifyUser',
    sValidator(
      'query',
      v.object({
        UserId: v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z0-9\-]*/), v.minCodePoints(1)),
        AccessString: v.optional(v.pipe(v.string(), v.regex(/.*\S.*/))),
        AppendAccessString: v.optional(v.pipe(v.string(), v.regex(/.*\S.*/))),
        Passwords: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
            v.minLength(1),
          ),
        ),
        NoPasswordRequired: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
        Action: v.literal('ModifyUser'),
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
    '/#Action=ModifyUser',
    sValidator(
      'query',
      v.object({ Action: v.literal('ModifyUser'), Version: v.literal('2015-02-02') }),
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
