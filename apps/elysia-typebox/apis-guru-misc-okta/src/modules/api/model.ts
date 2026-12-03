import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  findUserQuery: t.Object({ q: t.Optional(t.String({ example: 'user' })) }),
  createUserInGroupQuery: t.Object({ activate: t.Optional(t.String({ example: 'false' })) }),
  createUserInGroupBody: t.Object({
    groupIds: t.Optional(t.Array(t.String({ example: '{{groupId}}' }))),
    profile: t.Optional(
      t.Object({
        email: t.Optional(t.String({ example: 'isaac@{{email-suffix}}' })),
        firstName: t.Optional(t.String({ example: 'Isaac' })),
        lastName: t.Optional(t.String({ example: 'Brock' })),
        login: t.Optional(t.String({ example: 'isaac@{{email-suffix}}' })),
      }),
    ),
  }),
  getUserParams: t.Object({ userId: t.String() }),
  setRecoveryCredentialParams: t.Object({ userId: t.String() }),
  setRecoveryCredentialBody: t.Object({
    credentials: t.Optional(
      t.Object({
        recovery_question: t.Optional(
          t.Object({
            answer: t.Optional(t.String({ example: 'Annie Oakley' })),
            question: t.Optional(
              t.String({ example: "Who's a major player in the cowboy scene?" }),
            ),
          }),
        ),
      }),
    ),
  }),
  getAssignedAppLinksParams: t.Object({ userId: t.String() }),
  changePasswordParams: t.Object({ userId: t.String() }),
  changePasswordBody: t.Object({
    newPassword: t.Optional(t.Object({ value: t.Optional(t.String({ example: 'uTVM,TPw55' })) })),
    oldPassword: t.Optional(t.Object({ value: t.Optional(t.String({ example: '{{password}}' })) })),
  }),
  changeRecoveryQuestionParams: t.Object({ userId: t.String() }),
  changeRecoveryQuestionBody: t.Object({
    password: t.Optional(t.Object({ value: t.Optional(t.String({ example: '{{password}}' })) })),
    recovery_question: t.Optional(
      t.Object({
        answer: t.Optional(t.String({ example: 'My recovery credentials are updated' })),
        question: t.Optional(t.String({ example: 'What happens when I update my question' })),
      }),
    ),
  }),
  forgotPasswordOneTimeCodeParams: t.Object({ userId: t.String() }),
  forgotPasswordOneTimeCodeQuery: t.Object({
    sendEmail: t.Optional(t.String({ example: 'false' })),
  }),
  getGroupsForUserParams: t.Object({ userId: t.String() }),
  activateUserParams: t.Object({ userId: t.String() }),
  activateUserQuery: t.Object({ sendEmail: t.Optional(t.String({ example: 'false' })) }),
  deactivateUserParams: t.Object({ userId: t.String() }),
  setTempPasswordParams: t.Object({ userId: t.String() }),
  setTempPasswordQuery: t.Object({ tempPassword: t.Optional(t.String({ example: 'true' })) }),
  resetFactorsParams: t.Object({ userId: t.String() }),
  resetPasswordParams: t.Object({ userId: t.String() }),
  resetPasswordQuery: t.Object({ sendEmail: t.Optional(t.String({ example: 'false' })) }),
  suspendUserParams: t.Object({ userId: t.String() }),
  unlockUserParams: t.Object({ userId: t.String() }),
  unsuspendUserParams: t.Object({ userId: t.String() }),
  clearUserSessionsParams: t.Object({ userId: t.String() }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
