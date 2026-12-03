import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/v1/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupIds: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['{{groupId}}'] })),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['isaac@{{email-suffix}}'] }),
              ),
              firstName: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Isaac'] }),
              ),
              lastName: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Brock'] }),
              ),
              login: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['isaac@{{email-suffix}}'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/users/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/users/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/users/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credentials: Schema.optionalKey(
            Schema.Struct({
              recovery_question: Schema.optionalKey(
                Schema.Struct({
                  answer: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Annie Oakley'] }),
                  ),
                  question: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ["Who's a major player in the cowboy scene?"],
                    }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:userId/appLinks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/credentials/change_password',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          newPassword: Schema.optionalKey(
            Schema.Struct({
              value: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['uTVM,TPw55'] }),
              ),
            }),
          ),
          oldPassword: Schema.optionalKey(
            Schema.Struct({
              value: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['{{password}}'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/credentials/change_recovery_question',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(
            Schema.Struct({
              value: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['{{password}}'] }),
              ),
            }),
          ),
          recovery_question: Schema.optionalKey(
            Schema.Struct({
              answer: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['My recovery credentials are updated'],
                }),
              ),
              question: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['What happens when I update my question'],
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/credentials/forgot_password',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sendEmail: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:userId/groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/activate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sendEmail: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/deactivate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/expire_password',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tempPassword: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/reset_factors',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/reset_password',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sendEmail: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/suspend',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/unlock',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/unsuspend',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:userId/sessions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
