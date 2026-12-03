import { t, type UnwrapSchema } from 'elysia'
import {
  IssueTriggerBackpressureConfigsSchema,
  IssueTriggerChannelsSchema,
  IssueTriggerDeliveryConfigsSchema,
  IssueTriggerTransformationConfigsSchema,
  IssueTypeSchema,
  OperatorsSchema,
} from '../../components/schemas'

export const IssueTriggersModel = {
  getIssueTriggersQuery: t.Object({
    name: t.Optional(t.String({ maxLength: 255, description: 'Filter by issue trigger name' })),
    type: t.Optional(
      t.Union([
        t.UnionEnum(['delivery', 'transformation', 'backpressure'], {
          description: 'Issue type',
          default: undefined,
        }),
        t.Array(
          t.UnionEnum(['delivery', 'transformation', 'backpressure'], {
            description: 'Issue type',
            default: undefined,
          }),
        ),
      ]),
    ),
    disabled_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Date when the issue trigger was disabled',
      }),
    ),
    order_by: t.Optional(
      t.Union(
        [
          t.UnionEnum(['created_at', 'type'], { default: undefined }),
          t.Array(t.UnionEnum(['created_at', 'type'], { default: undefined }), {
            minItems: 2,
            maxItems: 2,
          }),
        ],
        { description: 'Sort key(s)' },
      ),
    ),
    dir: t.Optional(
      t.Union(
        [
          t.UnionEnum(['asc', 'desc'], { default: undefined }),
          t.Array(t.UnionEnum(['asc', 'desc'], { default: undefined }), {
            minItems: 2,
            maxItems: 2,
          }),
        ],
        { description: 'Sort direction(s)' },
      ),
    ),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 255, description: 'Result set size' })),
    next: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The ID to provide in the query to get the next set of results',
      }),
    ),
    prev: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The ID to provide in the query to get the previous set of results',
      }),
    ),
  }),
  upsertIssueTriggerBody: t.Object(
    {
      type: IssueTypeSchema,
      configs: t.Optional(
        t.Union(
          [
            IssueTriggerDeliveryConfigsSchema,
            IssueTriggerTransformationConfigsSchema,
            IssueTriggerBackpressureConfigsSchema,
          ],
          { description: 'Configuration object for the specific issue type selected' },
        ),
      ),
      channels: IssueTriggerChannelsSchema,
      name: t.String({
        maxLength: 255,
        description: 'Required unique name to use as reference when using the API',
      }),
    },
    { additionalProperties: false },
  ),
  createIssueTriggerBody: t.Object(
    {
      type: IssueTypeSchema,
      configs: t.Optional(
        t.Union(
          [
            IssueTriggerDeliveryConfigsSchema,
            IssueTriggerTransformationConfigsSchema,
            IssueTriggerBackpressureConfigsSchema,
          ],
          { description: 'Configuration object for the specific issue type selected' },
        ),
      ),
      channels: IssueTriggerChannelsSchema,
      name: t.Optional(
        t.Union([
          t.String({
            maxLength: 255,
            description: 'Optional unique name to use as reference when using the API',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  getIssueTriggerParams: t.Object({ id: t.String({ description: 'Issue trigger ID' }) }),
  updateIssueTriggerParams: t.Object({ id: t.String({ description: 'Issue trigger ID' }) }),
  updateIssueTriggerBody: t.Object(
    {
      configs: t.Optional(
        t.Union(
          [
            IssueTriggerDeliveryConfigsSchema,
            IssueTriggerTransformationConfigsSchema,
            IssueTriggerBackpressureConfigsSchema,
          ],
          { description: 'Configuration object for the specific issue type selected' },
        ),
      ),
      channels: t.Optional(IssueTriggerChannelsSchema),
      disabled_at: t.Optional(
        t.Union([t.Date({ description: 'Date when the issue trigger was disabled' }), t.Null()]),
      ),
      name: t.Optional(
        t.Union([
          t.String({
            maxLength: 255,
            description: 'Optional unique name to use as reference when using the API',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  deleteIssueTriggerParams: t.Object({ id: t.String({ description: 'Issue trigger ID' }) }),
  disableIssueTriggerParams: t.Object({ id: t.String({ description: 'Issue trigger ID' }) }),
  enableIssueTriggerParams: t.Object({ id: t.String({ description: 'Issue trigger ID' }) }),
} as const

export type IssueTriggersModel = {
  [k in keyof typeof IssueTriggersModel]: UnwrapSchema<(typeof IssueTriggersModel)[k]>
}
