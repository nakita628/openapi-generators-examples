import { t, type UnwrapSchema } from 'elysia'

export const RegistrationModel = {
  emailLoginBody: t.Object({
    email: t.String({ examples: ['user@mail.com'], description: 'The user email.' }),
    tokenName: t.Optional(
      t.String({
        examples: ['Your Client App Name'],
        description:
          'The desired name for the token. It will be displayed on the user account details.',
      }),
    ),
  }),
  emailLoginResponse200: t.Object({
    securityCode: t.String({
      examples: ['Practical Saola'],
      description:
        'The code the user is going to receive on the email. **Must** be displayed to the user so they can verify the request is the correct.',
    }),
    token: t.String({
      examples: ['T1dmvPu36nmyYisXAs7IRzcR'],
      description: 'The token used to verify the user accepted the login request',
    }),
  }),
  verifyTokenQuery: t.Object({
    email: t.Optional(t.String({ description: 'Email to verify the login.' })),
    token: t.String({ description: 'The token returned when the login was requested.' }),
    tokenName: t.Optional(
      t.String({
        examples: ['Your Client App Name'],
        description:
          'The desired name for the token. It will be displayed on the user account details.',
      }),
    ),
    ssoUserId: t.Optional(
      t.String({
        description:
          'The SAML Profile ID, when connecting a SAML Profile to a Team member for the first time.',
      }),
    ),
  }),
  verifyTokenResponse200: t.Object({
    email: t.String({
      examples: ['amy@example.com'],
      description: 'Email address of the authenticated user.',
    }),
    teamId: t.Optional(
      t.String({
        examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
        description:
          'When completing SAML Single Sign-On authentication, this will be the ID of the Team that was authenticated for.',
      }),
    ),
    token: t.String({
      examples: ['1ioXyz9Ue4xdCYGROet1dlKd'],
      description: 'The user authentication token that can be used to perform API requests.',
    }),
  }),
} as const

export type RegistrationModel = {
  [k in keyof typeof RegistrationModel]: UnwrapSchema<(typeof RegistrationModel)[k]>
}
