import { type } from 'arktype'

export const GenerateOptionsSchema = type({
  'model?': "'steve' | 'slim'",
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'variant?': type("'classic' | 'slim'").describe(
    'Skin variant - automatically determined based on the image if not specified',
  ),
  'visibility?': type('0 | 1').describe(
    'Visibility of the generated skin. 0 for public, 1 for private',
  ),
})

export type GenerateOptionsSchema = typeof GenerateOptionsSchema.infer

export const PartialSkinInfoSchema = type({
  id: 'number.integer',
  name: 'string',
  time: 'number.integer',
  url: 'string',
})

export type PartialSkinInfoSchema = typeof PartialSkinInfoSchema.infer

export const TextureInfoSchema = type({
  'signature?': 'string',
  'url?': 'string',
  'value?': 'string',
})

export type TextureInfoSchema = typeof TextureInfoSchema.infer

export const SkinDataSchema = type({ 'texture?': TextureInfoSchema, 'uuid?': 'string' })

export type SkinDataSchema = typeof SkinDataSchema.infer

export const SkinInfoSchema = type({
  'account?': 'number.integer',
  'accountId?': 'number.integer',
  data: SkinDataSchema,
  'duration?': 'number',
  id: 'number.integer',
  'idStr?': 'string',
  model: "'slim' | 'steve' | 'unknown'",
  'name?': 'string',
  'private?': 'boolean',
  'server?': 'string',
  'timestamp?': 'number',
  'uuid?': 'string',
  'variant?': "'classic' | 'slim'",
  'views?': 'number',
})

export type SkinInfoSchema = typeof SkinInfoSchema.infer

export const StatsSchema = type({ 'delay?': 'number', 'server?': 'string' })

export type StatsSchema = typeof StatsSchema.infer

export const UserValidationSchema = type({ 'name?': 'string', 'uuid?': 'string', valid: 'boolean' })

export type UserValidationSchema = typeof UserValidationSchema.infer
