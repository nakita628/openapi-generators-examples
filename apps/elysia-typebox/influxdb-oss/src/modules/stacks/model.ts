import { t, type UnwrapSchema } from 'elysia'
import { StackSchema } from '../../components/schemas'

export const StacksModel = {
  ListStacksQuery: t.Object({
    orgID: t.String(),
    name: t.Optional(t.String()),
    stackID: t.Optional(t.String()),
  }),
  ListStacksResponse200: t.Object({ stacks: t.Optional(t.Array(StackSchema)) }),
  ListStacksResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  CreateStackBody: t.Object(
    {
      orgID: t.Optional(t.String()),
      name: t.Optional(t.String()),
      description: t.Optional(t.String()),
      urls: t.Optional(t.Array(t.String())),
    },
    { title: 'PostStackRequest' },
  ),
  CreateStackResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  ReadStackParams: t.Object({ stack_id: t.String() }),
  DeleteStackParams: t.Object({ stack_id: t.String() }),
  DeleteStackQuery: t.Object({ orgID: t.String() }),
  UpdateStackParams: t.Object({ stack_id: t.String() }),
  UpdateStackBody: t.Object(
    {
      name: t.Optional(t.Union([t.String(), t.Null()])),
      description: t.Optional(t.Union([t.String(), t.Null()])),
      templateURLs: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
      additionalResources: t.Optional(
        t.Array(
          t.Object({
            resourceID: t.String(),
            kind: t.String(),
            templateMetaName: t.Optional(t.String()),
          }),
        ),
      ),
    },
    { title: 'PatchStackRequest' },
  ),
  UninstallStackParams: t.Object({ stack_id: t.String() }),
} as const

export type StacksModel = { [k in keyof typeof StacksModel]: UnwrapSchema<(typeof StacksModel)[k]> }
