import { t, type UnwrapSchema } from 'elysia'

export const SessionModel = {
  SessionController_findAllPaginatedQuery: t.Object({
    id: t.Optional(t.String()),
    name: t.Optional(t.String({ maxLength: 40 })),
    assistantId: t.Optional(t.String()),
    assistantIdAny: t.Optional(t.String({ example: 'assistant-1,assistant-2,assistant-3' })),
    squadId: t.Optional(t.String()),
    workflowId: t.Optional(t.String()),
    numberE164CheckEnabled: t.Optional(t.Boolean({ default: true })),
    extension: t.Optional(t.String({ maxLength: 10, example: null })),
    assistantOverrides: t.Optional(t.Unknown()),
    squadOverrides: t.Optional(t.Unknown()),
    number: t.Optional(t.String({ minLength: 3, maxLength: 40 })),
    sipUri: t.Optional(t.String()),
    email: t.Optional(t.String({ maxLength: 40 })),
    externalId: t.Optional(t.String({ maxLength: 40 })),
    customerNumberAny: t.Optional(t.String({ example: '+1234567890,+0987654321' })),
    idAny: t.Optional(t.String()),
    phoneNumberId: t.Optional(t.String()),
    phoneNumberIdAny: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Number({ minimum: 1 })),
    sortOrder: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
    sortBy: t.Optional(t.UnionEnum(['createdAt', 'duration', 'cost'], { default: undefined })),
    limit: t.Optional(t.Number({ minimum: 0, maximum: 1000 })),
    createdAtGt: t.Optional(t.Date()),
    createdAtLt: t.Optional(t.Date()),
    createdAtGe: t.Optional(t.Date()),
    createdAtLe: t.Optional(t.Date()),
    updatedAtGt: t.Optional(t.Date()),
    updatedAtLt: t.Optional(t.Date()),
    updatedAtGe: t.Optional(t.Date()),
    updatedAtLe: t.Optional(t.Date()),
  }),
  SessionController_findOneParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  SessionController_removeParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  SessionController_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type SessionModel = {
  [k in keyof typeof SessionModel]: UnwrapSchema<(typeof SessionModel)[k]>
}
