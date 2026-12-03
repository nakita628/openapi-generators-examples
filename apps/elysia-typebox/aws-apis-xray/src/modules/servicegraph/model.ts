import { t, type UnwrapSchema } from 'elysia'

export const ServicegraphModel = {
  GetServiceGraphQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  GetServiceGraphHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetServiceGraphBody: t.Object({
    StartTime: t.Date({
      description: 'The start of the time frame for which to generate a graph.',
    }),
    EndTime: t.Date({ description: 'The end of the timeframe for which to generate a graph.' }),
    GroupName: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 32,
        description: 'The name of a group based on which you want to generate a graph.',
      }),
    ),
    GroupARN: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 400,
        description:
          'The Amazon Resource Name (ARN) of a group based on which you want to generate a graph.',
      }),
    ),
    NextToken: t.Optional(t.String({ description: 'Pagination token.' })),
  }),
} as const

export type ServicegraphModel = {
  [k in keyof typeof ServicegraphModel]: UnwrapSchema<(typeof ServicegraphModel)[k]>
}
