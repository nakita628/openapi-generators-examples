import { t, type UnwrapSchema } from 'elysia'

export const ListimagepackagesModel = {
  ListImagePackagesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListImagePackagesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListImagePackagesBody: t.Object({
    imageBuildVersionArn: t.String({
      pattern:
        '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+/[0-9]+$',
      description:
        'Filter results for the ListImagePackages request by the Image Build Version ARN',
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

export type ListimagepackagesModel = {
  [k in keyof typeof ListimagepackagesModel]: UnwrapSchema<(typeof ListimagepackagesModel)[k]>
}
