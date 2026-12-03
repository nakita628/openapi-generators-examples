import { t } from 'elysia'

export const _400ResponseSchema = t.Object({ message: t.Optional(t.String()) })

export const _401ResponseSchema = t.Object({ message: t.Optional(t.String()) })

export const _403ResponseSchema = t.Object({ message: t.Optional(t.String()) })

export const _404ResponseSchema = t.Object({ message: t.Optional(t.String()) })

export const _422ResponseSchema = t.Object({ message: t.Optional(t.String()) })

export const _500ResponseSchema = t.Object({ message: t.Optional(t.String()) })
