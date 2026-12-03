import { t, type UnwrapSchema } from 'elysia'
import {
  AssistantSchema,
  AssistantManagedConflictResponseDTOSchema,
  AssistantPinnedConflictResponseDTOSchema,
} from '../../components/schemas'

export const AssistantModel = {
  AssistantController_findAllQuery: t.Object({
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
  AssistantController_findAllResponse200: t.Array(AssistantSchema),
  AssistantController_findOneParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  AssistantController_removeParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  AssistantController_removeResponse409: t.Union([
    AssistantPinnedConflictResponseDTOSchema,
    AssistantManagedConflictResponseDTOSchema,
  ]),
  AssistantController_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type AssistantModel = {
  [k in keyof typeof AssistantModel]: UnwrapSchema<(typeof AssistantModel)[k]>
}
