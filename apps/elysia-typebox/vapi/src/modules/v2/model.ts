import { t, type UnwrapSchema } from 'elysia'
import { KnowledgeBaseV2Schema, KnowledgeBaseV2FileSchema } from '../../components/schemas'

export const V2Model = {
  CampaignController_findAllV2Query: t.Object({
    id: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(['scheduled', 'in-progress', 'ended', 'cancelled', 'archived'], {
        default: undefined,
      }),
    ),
    includeCounters: t.Optional(t.Boolean()),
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
  CampaignController_findOneV2Params: t.Object({ id: t.String({ format: 'uuid' }) }),
  CampaignController_findOneV2Query: t.Object({ includeCounters: t.Optional(t.Boolean()) }),
  CampaignController_removeV2Params: t.Object({ id: t.String({ format: 'uuid' }) }),
  CampaignController_updateV2Params: t.Object({ id: t.String({ format: 'uuid' }) }),
  CampaignController_getCampaignV2ContactsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  CampaignController_getCampaignV2ContactsQuery: t.Object({
    status: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'contact.pending',
            'contact.dispatched',
            'contact.completed',
            'contact.failed',
            'contact.skipped',
            'contact.predial-failed',
          ],
          { default: undefined },
        ),
      ),
    ),
    limit: t.Optional(t.Number({ minimum: 1, maximum: 1000 })),
    sortBy: t.Optional(t.UnionEnum(['position', 'status'], { default: undefined })),
    page: t.Optional(t.Number({ minimum: 1 })),
  }),
  PhoneNumberController_findAllPaginatedQuery: t.Object({
    search: t.Optional(t.String({ maxLength: 100 })),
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
  KnowledgeBaseV2Controller_findAllQuery: t.Object({
    limit: t.Optional(t.Number({ minimum: 0, maximum: 1000 })),
  }),
  KnowledgeBaseV2Controller_findAllResponse200: t.Array(KnowledgeBaseV2Schema),
  KnowledgeBaseV2Controller_filesGetParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  KnowledgeBaseV2Controller_filesGetResponse200: t.Array(KnowledgeBaseV2FileSchema),
  KnowledgeBaseV2Controller_fileAttachParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  KnowledgeBaseV2Controller_fileDetachParams: t.Object({
    id: t.String({ format: 'uuid' }),
    fileId: t.String({ format: 'uuid' }),
  }),
  KnowledgeBaseV2Controller_fileRetryParams: t.Object({
    id: t.String({ format: 'uuid' }),
    fileId: t.String({ format: 'uuid' }),
  }),
  KnowledgeBaseV2Controller_findOneParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  KnowledgeBaseV2Controller_removeParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  KnowledgeBaseV2Controller_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
