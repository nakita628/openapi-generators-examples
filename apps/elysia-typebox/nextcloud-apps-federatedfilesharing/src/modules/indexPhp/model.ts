import { t, type UnwrapSchema } from 'elysia'

export const IndexPhpModel = {
  mountPublicLinkCreateFederatedShareBody: t.Object({
    shareWith: t.String({ description: 'Username to share with' }),
    token: t.String({ description: 'Token of the share' }),
    password: t.Optional(t.String({ description: 'Password of the share', default: '' })),
  }),
  mountPublicLinkCreateFederatedShareResponse200: t.Object({ remoteUrl: t.String() }),
  mountPublicLinkCreateFederatedShareResponse400: t.Object({ message: t.String() }),
} as const

export type IndexPhpModel = {
  [k in keyof typeof IndexPhpModel]: UnwrapSchema<(typeof IndexPhpModel)[k]>
}
