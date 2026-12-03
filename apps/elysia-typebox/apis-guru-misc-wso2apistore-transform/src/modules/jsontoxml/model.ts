import { t, type UnwrapSchema } from 'elysia'

export const JsontoxmlModel = { postJsontoxmlBody: t.String({ default: '{"foo":"bar"}' }) } as const

export type JsontoxmlModel = {
  [k in keyof typeof JsontoxmlModel]: UnwrapSchema<(typeof JsontoxmlModel)[k]>
}
