import { t, type UnwrapSchema } from 'elysia'
import {
  WorkflowLogEntryDtoSchema,
  WorkflowResponseDtoSchema,
  WorkflowTriggerResponseDtoSchema,
} from '../../components/schemas'

export const WorkflowsModel = {
  searchWorkflowsQuery: t.Object({
    description: t.Optional(t.String()),
    enabled: t.Optional(t.Boolean()),
    id: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
    logging: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
    trigger: t.Optional(
      t.UnionEnum(['AssetCreate', 'AssetMetadataExtraction', 'AssetOcrExtraction', 'AssetTagged'], {
        description: 'Plugin trigger type',
        default: undefined,
      }),
    ),
  }),
  searchWorkflowsResponse200: t.Array(WorkflowResponseDtoSchema),
  getWorkflowTriggersResponse200: t.Array(WorkflowTriggerResponseDtoSchema),
  getWorkflowParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  updateWorkflowParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  deleteWorkflowParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  getWorkflowLogsParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  getWorkflowLogsQuery: t.Object({
    before: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0, default: 50 })),
    result: t.Optional(
      t.UnionEnum(['completed', 'halted', 'error'], {
        description: 'Workflow run result',
        default: undefined,
      }),
    ),
  }),
  getWorkflowLogsResponse200: t.Array(WorkflowLogEntryDtoSchema),
  getWorkflowForShareParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
} as const

export type WorkflowsModel = {
  [k in keyof typeof WorkflowsModel]: UnwrapSchema<(typeof WorkflowsModel)[k]>
}
