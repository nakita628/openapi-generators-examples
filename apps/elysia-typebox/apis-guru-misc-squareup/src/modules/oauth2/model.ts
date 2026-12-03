import { t, type UnwrapSchema } from 'elysia'

export const Oauth2Model = { RenewTokenParams: t.Object({ client_id: t.String() }) } as const

export type Oauth2Model = { [k in keyof typeof Oauth2Model]: UnwrapSchema<(typeof Oauth2Model)[k]> }
