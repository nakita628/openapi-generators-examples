import { t, type UnwrapSchema } from 'elysia'

export const TransitionsModel = {
  getTransitionsQuery: t.Object({
    transitionType: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
  }),
  postTransitionsHeaders: t.Object({ 'content-type': t.String() }),
  getTransitionsByTransitionIdParams: t.Object({ transitionId: t.String() }),
  deleteTransitionsByTransitionIdParams: t.Object({ transitionId: t.String() }),
  optionsTransitionsByTransitionIdParams: t.Object({ transitionId: t.String() }),
  patchTransitionsByTransitionIdParams: t.Object({ transitionId: t.String() }),
  patchTransitionsByTransitionIdHeaders: t.Object({ 'content-type': t.String() }),
  getTransitionsByTransitionIdExecutionsParams: t.Object({ transitionId: t.String() }),
  getTransitionsByTransitionIdExecutionsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    order: t.Optional(t.String()),
    executionId: t.Optional(t.String()),
    status: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
    sortBy: t.Optional(t.String()),
  }),
  postTransitionsByTransitionIdExecutionsParams: t.Object({ transitionId: t.String() }),
  postTransitionsByTransitionIdExecutionsHeaders: t.Object({ 'content-type': t.String() }),
  optionsTransitionsByTransitionIdExecutionsParams: t.Object({ transitionId: t.String() }),
  getTransitionsByTransitionIdExecutionsByExecutionIdParams: t.Object({
    transitionId: t.String(),
    executionId: t.String(),
  }),
  optionsTransitionsByTransitionIdExecutionsByExecutionIdParams: t.Object({
    transitionId: t.String(),
    executionId: t.String(),
  }),
  patchTransitionsByTransitionIdExecutionsByExecutionIdParams: t.Object({
    transitionId: t.String(),
    executionId: t.String(),
  }),
  patchTransitionsByTransitionIdExecutionsByExecutionIdHeaders: t.Object({
    'content-type': t.String(),
  }),
  postTransitionsByTransitionIdExecutionsByExecutionIdHeartbeatsParams: t.Object({
    transitionId: t.String(),
    executionId: t.String(),
  }),
  postTransitionsByTransitionIdExecutionsByExecutionIdHeartbeatsHeaders: t.Object({
    'content-type': t.String(),
  }),
  optionsTransitionsByTransitionIdExecutionsByExecutionIdHeartbeatsParams: t.Object({
    transitionId: t.String(),
    executionId: t.String(),
  }),
} as const

export type TransitionsModel = {
  [k in keyof typeof TransitionsModel]: UnwrapSchema<(typeof TransitionsModel)[k]>
}
