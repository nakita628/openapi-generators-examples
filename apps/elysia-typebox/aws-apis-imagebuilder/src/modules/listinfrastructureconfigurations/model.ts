import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ListinfrastructureconfigurationsModel = {
  ListInfrastructureConfigurationsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListInfrastructureConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListInfrastructureConfigurationsBody: t.Object({
    filters: t.Optional(
      t.Array(FilterSchema, {
        minItems: 1,
        maxItems: 10,
        description: 'You can filter on <code>name</code> to streamline results.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 25,
        description: 'The maximum items to return in a request.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 65535,
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      }),
    ),
  }),
} as const

export type ListinfrastructureconfigurationsModel = {
  [k in keyof typeof ListinfrastructureconfigurationsModel]: UnwrapSchema<
    (typeof ListinfrastructureconfigurationsModel)[k]
  >
}
