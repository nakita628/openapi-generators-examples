import { t, type UnwrapSchema } from 'elysia'

export const WebcronModel = {
  getWebcronHeaders: t.Object({ 'x-requested-with': t.String({ example: 'XMLHttpRequest' }) }),
} as const

export type WebcronModel = {
  [k in keyof typeof WebcronModel]: UnwrapSchema<(typeof WebcronModel)[k]>
}
