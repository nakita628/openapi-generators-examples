import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getApiV1UsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
})

export const postApiV1UsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      activate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupIds: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['{{groupId}}'] })),
      ),
      profile: Schema.optionalKey(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['isaac@{{email-suffix}}'] }),
          ),
          firstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Isaac'] })),
          lastName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Brock'] })),
          login: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['isaac@{{email-suffix}}'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getApiV1UsersMeHandler = defineHandler({})

export const getApiV1UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})

export const putApiV1UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
})

export const getApiV1UsersUserIdAppLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})

export const postApiV1UsersUserIdCredentialsChangePasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      newPassword: Schema.optionalKey(
        Schema.Struct({
          value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['uTVM,TPw55'] })),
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
})

export const postApiV1UsersUserIdCredentialsChangeRecoveryQuestionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
            Schema.String.annotate({ jsonSchemaExamples: ['My recovery credentials are updated'] }),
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
})

export const postApiV1UsersUserIdCredentialsForgotPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sendEmail: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
    }),
  ),
})

export const getApiV1UsersUserIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})

export const postApiV1UsersUserIdLifecycleActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sendEmail: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
    }),
  ),
})

export const postApiV1UsersUserIdLifecycleDeactivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})

export const postApiV1UsersUserIdLifecycleExpirePasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tempPassword: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['true'] })),
    }),
  ),
})

export const postApiV1UsersUserIdLifecycleResetFactorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})

export const postApiV1UsersUserIdLifecycleResetPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sendEmail: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
    }),
  ),
})

export const postApiV1UsersUserIdLifecycleSuspendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})

export const postApiV1UsersUserIdLifecycleUnlockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})

export const postApiV1UsersUserIdLifecycleUnsuspendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})

export const deleteApiV1UsersUserIdSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})
