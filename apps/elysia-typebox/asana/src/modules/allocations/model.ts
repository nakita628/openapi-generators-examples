import { t, type UnwrapSchema } from 'elysia'
import {
  AllocationRequestSchema,
  AllocationResponseSchema,
  EmptyResponseSchema,
  NextPageSchema,
} from '../../components/schemas'

export const AllocationsModel = {
  getAllocationParams: t.Object({ allocation_gid: t.String() }),
  getAllocationQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'assignee',
            'assignee.name',
            'created_by',
            'created_by.name',
            'effort',
            'effort.type',
            'effort.value',
            'end_date',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'resource_subtype',
            'start_date',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getAllocationResponse200: t.Object({ data: t.Optional(AllocationResponseSchema) }),
  updateAllocationParams: t.Object({ allocation_gid: t.String() }),
  updateAllocationQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'assignee',
            'assignee.name',
            'created_by',
            'created_by.name',
            'effort',
            'effort.type',
            'effort.value',
            'end_date',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'resource_subtype',
            'start_date',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  updateAllocationBody: t.Object({ data: t.Optional(AllocationRequestSchema) }),
  updateAllocationResponse200: t.Object({ data: t.Optional(AllocationResponseSchema) }),
  deleteAllocationParams: t.Object({ allocation_gid: t.String() }),
  deleteAllocationQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  deleteAllocationResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
  getAllocationsQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    parent: t.Optional(t.String()),
    assignee: t.Optional(t.String()),
    workspace: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.String()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'assignee',
            'assignee.name',
            'created_by',
            'created_by.name',
            'effort',
            'effort.type',
            'effort.value',
            'end_date',
            'offset',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'path',
            'resource_subtype',
            'start_date',
            'uri',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getAllocationsResponse200: t.Object({
    data: t.Optional(t.Array(AllocationResponseSchema)),
    next_page: t.Optional(NextPageSchema),
  }),
  createAllocationQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'assignee',
            'assignee.name',
            'created_by',
            'created_by.name',
            'effort',
            'effort.type',
            'effort.value',
            'end_date',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'resource_subtype',
            'start_date',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  createAllocationBody: t.Object({
    data: t.Optional(t.Intersect([AllocationRequestSchema, t.Object({})])),
  }),
  createAllocationResponse201: t.Object({ data: t.Optional(AllocationResponseSchema) }),
} as const

export type AllocationsModel = {
  [k in keyof typeof AllocationsModel]: UnwrapSchema<(typeof AllocationsModel)[k]>
}
