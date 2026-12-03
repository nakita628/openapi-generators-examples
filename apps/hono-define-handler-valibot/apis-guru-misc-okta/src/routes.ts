import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getApiV1UsersHandler = defineHandler({
  query: v.partial(v.object({ q: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
})

export const postApiV1UsersHandler = defineHandler({
  query: v.partial(v.object({ activate: v.pipe(v.string(), v.metadata({ examples: ['false'] })) })),
  json: v.partial(
    v.object({
      groupIds: v.array(v.pipe(v.string(), v.metadata({ examples: ['{{groupId}}'] }))),
      profile: v.partial(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['isaac@{{email-suffix}}'] })),
          firstName: v.pipe(v.string(), v.metadata({ examples: ['Isaac'] })),
          lastName: v.pipe(v.string(), v.metadata({ examples: ['Brock'] })),
          login: v.pipe(v.string(), v.metadata({ examples: ['isaac@{{email-suffix}}'] })),
        }),
      ),
    }),
  ),
})

export const getApiV1UsersMeHandler = defineHandler({})

export const getApiV1UsersUserIdHandler = defineHandler({ param: v.object({ userId: v.string() }) })

export const putApiV1UsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: v.partial(
    v.object({
      credentials: v.partial(
        v.object({
          recovery_question: v.partial(
            v.object({
              answer: v.pipe(v.string(), v.metadata({ examples: ['Annie Oakley'] })),
              question: v.pipe(
                v.string(),
                v.metadata({ examples: ["Who's a major player in the cowboy scene?"] }),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getApiV1UsersUserIdAppLinksHandler = defineHandler({
  param: v.object({ userId: v.string() }),
})

export const postApiV1UsersUserIdCredentialsChangePasswordHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: v.partial(
    v.object({
      newPassword: v.partial(
        v.object({ value: v.pipe(v.string(), v.metadata({ examples: ['uTVM,TPw55'] })) }),
      ),
      oldPassword: v.partial(
        v.object({ value: v.pipe(v.string(), v.metadata({ examples: ['{{password}}'] })) }),
      ),
    }),
  ),
})

export const postApiV1UsersUserIdCredentialsChangeRecoveryQuestionHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: v.partial(
    v.object({
      password: v.partial(
        v.object({ value: v.pipe(v.string(), v.metadata({ examples: ['{{password}}'] })) }),
      ),
      recovery_question: v.partial(
        v.object({
          answer: v.pipe(
            v.string(),
            v.metadata({ examples: ['My recovery credentials are updated'] }),
          ),
          question: v.pipe(
            v.string(),
            v.metadata({ examples: ['What happens when I update my question'] }),
          ),
        }),
      ),
    }),
  ),
})

export const postApiV1UsersUserIdCredentialsForgotPasswordHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({ sendEmail: v.pipe(v.string(), v.metadata({ examples: ['false'] })) }),
  ),
})

export const getApiV1UsersUserIdGroupsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
})

export const postApiV1UsersUserIdLifecycleActivateHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({ sendEmail: v.pipe(v.string(), v.metadata({ examples: ['false'] })) }),
  ),
})

export const postApiV1UsersUserIdLifecycleDeactivateHandler = defineHandler({
  param: v.object({ userId: v.string() }),
})

export const postApiV1UsersUserIdLifecycleExpirePasswordHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({ tempPassword: v.pipe(v.string(), v.metadata({ examples: ['true'] })) }),
  ),
})

export const postApiV1UsersUserIdLifecycleResetFactorsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
})

export const postApiV1UsersUserIdLifecycleResetPasswordHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({ sendEmail: v.pipe(v.string(), v.metadata({ examples: ['false'] })) }),
  ),
})

export const postApiV1UsersUserIdLifecycleSuspendHandler = defineHandler({
  param: v.object({ userId: v.string() }),
})

export const postApiV1UsersUserIdLifecycleUnlockHandler = defineHandler({
  param: v.object({ userId: v.string() }),
})

export const postApiV1UsersUserIdLifecycleUnsuspendHandler = defineHandler({
  param: v.object({ userId: v.string() }),
})

export const deleteApiV1UsersUserIdSessionsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
})
