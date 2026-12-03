import { t, type UnwrapSchema } from 'elysia'

export const ListcomponentbuildversionsModel = {
  ListComponentBuildVersionsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListComponentBuildVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListComponentBuildVersionsBody: t.Object({
    componentVersionArn: t.String({
      pattern:
        '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
      description:
        'The component version Amazon Resource Name (ARN) whose versions you want to list.',
    }),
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

export type ListcomponentbuildversionsModel = {
  [k in keyof typeof ListcomponentbuildversionsModel]: UnwrapSchema<
    (typeof ListcomponentbuildversionsModel)[k]
  >
}
