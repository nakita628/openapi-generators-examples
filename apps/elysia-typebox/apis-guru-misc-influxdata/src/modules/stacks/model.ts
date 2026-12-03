import { t, type UnwrapSchema } from 'elysia'
import { StackSchema } from '../../components/schemas'

export const StacksModel = {
  ListStacksQuery: t.Object({
    orgID: t.String(),
    name: t.Optional(t.String()),
    stackID: t.Optional(t.String()),
  }),
  ListStacksResponse200: t.Object({ stacks: t.Optional(t.Array(StackSchema)) }),
  CreateStackBody: t.Object(
    {
      description: t.Optional(t.String()),
      name: t.Optional(t.String()),
      orgID: t.Optional(t.String()),
      urls: t.Optional(t.Array(t.String())),
    },
    { title: 'PostStackRequest' },
  ),
  ReadStackParams: t.Object({ stack_id: t.String() }),
  DeleteStackParams: t.Object({ stack_id: t.String() }),
  DeleteStackQuery: t.Object({ orgID: t.String() }),
  UpdateStackParams: t.Object({ stack_id: t.String() }),
  UpdateStackBody: t.Object(
    {
      additionalResources: t.Optional(
        t.Array(
          t.Object({
            kind: t.String(),
            resourceID: t.String(),
            templateMetaName: t.Optional(t.String()),
          }),
        ),
      ),
      description: t.Optional(t.Union([t.String(), t.Null()])),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      templateURLs: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    },
    { title: 'PatchStackRequest' },
  ),
  UninstallStackParams: t.Object({ stack_id: t.String() }),
} as const

export type StacksModel = { [k in keyof typeof StacksModel]: UnwrapSchema<(typeof StacksModel)[k]> }
