import { type } from 'arktype'

export const ExudeBeanSchema = type({ 'data?': 'string', 'links?': 'string[]' })

export type ExudeBean = typeof ExudeBeanSchema.infer

export const ExudeResponseBeanSchema = type({ 'data?': 'string' })

export type ExudeResponseBean = typeof ExudeResponseBeanSchema.infer
