import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ExudeBeanSchema = type({ 'data?': 'string', 'links?': 'string[]' }).configure({
  ref: 'ExudeBean',
})

export type ExudeBean = typeof ExudeBeanSchema.infer

export const ExudeResponseBeanSchema = type({ 'data?': 'string' }).configure({
  ref: 'ExudeResponseBean',
})

export type ExudeResponseBean = typeof ExudeResponseBeanSchema.infer
