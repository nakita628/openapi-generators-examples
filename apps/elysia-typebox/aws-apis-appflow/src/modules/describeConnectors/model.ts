import { t, type UnwrapSchema } from 'elysia'
import { ConnectorTypeSchema } from '../../components/schemas'

export const DescribeConnectorsModel = {
  DescribeConnectorsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeConnectorsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeConnectorsBody: t.Object({
    connectorTypes: t.Optional(
      t.Array(ConnectorTypeSchema, {
        minItems: 0,
        maxItems: 100,
        description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'The maximum number of items that should be returned in the result set. The default is 20.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        pattern: '\\S+',
        maxLength: 2048,
        description: ' The pagination token for the next page of data. ',
      }),
    ),
  }),
} as const

export type DescribeConnectorsModel = {
  [k in keyof typeof DescribeConnectorsModel]: UnwrapSchema<(typeof DescribeConnectorsModel)[k]>
}
