import { t, type UnwrapSchema } from 'elysia'
import { ActionIDsSchema } from '../../components/schemas'

export const ListtemplateactionsModel = {
  ListTemplateActionsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListTemplateActionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTemplateActionsBody: t.Object({
    filters: t.Optional(
      t.Object(
        { actionIDs: t.Optional(t.Intersect([ActionIDsSchema, t.Unknown()])) },
        { description: 'Template post migration custom action filters.' },
      ),
    ),
    launchConfigurationTemplateID: t.String({
      pattern: '^lct-[0-9a-zA-Z]{17}$',
      minLength: 21,
      maxLength: 21,
      description: 'Launch configuration template ID.',
    }),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          'Maximum amount of items to return when listing template post migration custom actions.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2048,
        description: 'Next token to use when listing template post migration custom actions.',
      }),
    ),
  }),
} as const

export type ListtemplateactionsModel = {
  [k in keyof typeof ListtemplateactionsModel]: UnwrapSchema<(typeof ListtemplateactionsModel)[k]>
}
