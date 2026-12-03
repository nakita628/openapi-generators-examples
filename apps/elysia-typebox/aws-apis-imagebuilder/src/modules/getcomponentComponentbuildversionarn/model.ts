import { t, type UnwrapSchema } from 'elysia'

export const GetcomponentComponentbuildversionarnModel = {
  GetComponentQuery: t.Object({
    componentBuildVersionArn: t.String({
      pattern:
        '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component/[a-z0-9-_]+/(?:(?:([0-9]+|x)\\.([0-9]+|x)\\.([0-9]+|x))|(?:[0-9]+\\.[0-9]+\\.[0-9]+/[0-9]+))$',
    }),
  }),
  GetComponentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type GetcomponentComponentbuildversionarnModel = {
  [k in keyof typeof GetcomponentComponentbuildversionarnModel]: UnwrapSchema<
    (typeof GetcomponentComponentbuildversionarnModel)[k]
  >
}
