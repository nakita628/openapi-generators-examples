import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getApiV1UsersHandler = defineHandler({
  query: z.object({
    q: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
})

export const postApiV1UsersHandler = defineHandler({
  query: z.object({
    activate: z
      .string()
      .meta({ examples: ['false'] })
      .exactOptional(),
  }),
  json: z.object({
    groupIds: z.array(z.string().meta({ examples: ['{{groupId}}'] })).exactOptional(),
    profile: z
      .object({
        email: z
          .string()
          .meta({ examples: ['isaac@{{email-suffix}}'] })
          .exactOptional(),
        firstName: z
          .string()
          .meta({ examples: ['Isaac'] })
          .exactOptional(),
        lastName: z
          .string()
          .meta({ examples: ['Brock'] })
          .exactOptional(),
        login: z
          .string()
          .meta({ examples: ['isaac@{{email-suffix}}'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getApiV1UsersMeHandler = defineHandler({})

export const getApiV1UsersUserIdHandler = defineHandler({ param: z.object({ userId: z.string() }) })

export const putApiV1UsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: z.object({
    credentials: z
      .object({
        recovery_question: z
          .object({
            answer: z
              .string()
              .meta({ examples: ['Annie Oakley'] })
              .exactOptional(),
            question: z
              .string()
              .meta({ examples: ["Who's a major player in the cowboy scene?"] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getApiV1UsersUserIdAppLinksHandler = defineHandler({
  param: z.object({ userId: z.string() }),
})

export const postApiV1UsersUserIdCredentialsChangePasswordHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: z.object({
    newPassword: z
      .object({
        value: z
          .string()
          .meta({ examples: ['uTVM,TPw55'] })
          .exactOptional(),
      })
      .exactOptional(),
    oldPassword: z
      .object({
        value: z
          .string()
          .meta({ examples: ['{{password}}'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postApiV1UsersUserIdCredentialsChangeRecoveryQuestionHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: z.object({
    password: z
      .object({
        value: z
          .string()
          .meta({ examples: ['{{password}}'] })
          .exactOptional(),
      })
      .exactOptional(),
    recovery_question: z
      .object({
        answer: z
          .string()
          .meta({ examples: ['My recovery credentials are updated'] })
          .exactOptional(),
        question: z
          .string()
          .meta({ examples: ['What happens when I update my question'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postApiV1UsersUserIdCredentialsForgotPasswordHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    sendEmail: z
      .string()
      .meta({ examples: ['false'] })
      .exactOptional(),
  }),
})

export const getApiV1UsersUserIdGroupsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
})

export const postApiV1UsersUserIdLifecycleActivateHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    sendEmail: z
      .string()
      .meta({ examples: ['false'] })
      .exactOptional(),
  }),
})

export const postApiV1UsersUserIdLifecycleDeactivateHandler = defineHandler({
  param: z.object({ userId: z.string() }),
})

export const postApiV1UsersUserIdLifecycleExpirePasswordHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    tempPassword: z
      .string()
      .meta({ examples: ['true'] })
      .exactOptional(),
  }),
})

export const postApiV1UsersUserIdLifecycleResetFactorsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
})

export const postApiV1UsersUserIdLifecycleResetPasswordHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    sendEmail: z
      .string()
      .meta({ examples: ['false'] })
      .exactOptional(),
  }),
})

export const postApiV1UsersUserIdLifecycleSuspendHandler = defineHandler({
  param: z.object({ userId: z.string() }),
})

export const postApiV1UsersUserIdLifecycleUnlockHandler = defineHandler({
  param: z.object({ userId: z.string() }),
})

export const postApiV1UsersUserIdLifecycleUnsuspendHandler = defineHandler({
  param: z.object({ userId: z.string() }),
})

export const deleteApiV1UsersUserIdSessionsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
})
