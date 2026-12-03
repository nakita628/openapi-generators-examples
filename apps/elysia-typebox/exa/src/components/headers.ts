import { t } from 'elysia'

export const XRequestIdHeaderSchema = t.String()

export const XExaQueuedHeaderSchema = t.UnionEnum(['true', 'false'], { default: undefined })

export const XExaQueueMsHeaderSchema = t.String()
