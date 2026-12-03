import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  DescribeSourceServersRequestApplicationIDsSchema,
  DescribeSourceServersRequestFiltersIDsSchema,
  LifeCycleStatesSchema,
  ReplicationTypesSchema,
} from '../../components/schemas'

export const DescribesourceserversModel = {
  DescribeSourceServersQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeSourceServersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeSourceServersBody: t.Object({
    filters: t.Optional(
      t.Object(
        {
          applicationIDs: t.Optional(
            t.Intersect([DescribeSourceServersRequestApplicationIDsSchema, t.Unknown()]),
          ),
          isArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          lifeCycleStates: t.Optional(t.Intersect([LifeCycleStatesSchema, t.Unknown()])),
          replicationTypes: t.Optional(t.Intersect([ReplicationTypesSchema, t.Unknown()])),
          sourceServerIDs: t.Optional(
            t.Intersect([DescribeSourceServersRequestFiltersIDsSchema, t.Unknown()]),
          ),
        },
        { description: 'Request to filter Source Servers list.' },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Request to filter Source Servers list by maximum results.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2048,
        description: 'Request to filter Source Servers list by next token.',
      }),
    ),
  }),
} as const

export type DescribesourceserversModel = {
  [k in keyof typeof DescribesourceserversModel]: UnwrapSchema<
    (typeof DescribesourceserversModel)[k]
  >
}
