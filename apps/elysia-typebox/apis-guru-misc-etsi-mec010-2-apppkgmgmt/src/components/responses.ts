import { t } from 'elysia'
import { ProblemDetailsSchema } from './schemas'

export const _204ResponseSchema = t.Void()

export const _206ResponseSchema = t.Void()

export const _400ResponseSchema = ProblemDetailsSchema

export const _401ResponseSchema = ProblemDetailsSchema

export const _403ResponseSchema = ProblemDetailsSchema

export const _404ResponseSchema = ProblemDetailsSchema

export const _406ResponseSchema = ProblemDetailsSchema

export const _409ResponseSchema = ProblemDetailsSchema

export const _412ResponseSchema = ProblemDetailsSchema

export const _414ResponseSchema = ProblemDetailsSchema

export const _415ResponseSchema = ProblemDetailsSchema

export const _416ResponseSchema = t.Void()

export const _422ResponseSchema = ProblemDetailsSchema

export const _429ResponseSchema = ProblemDetailsSchema

export const AppPkgContent200ResponseSchema = t.Void()
