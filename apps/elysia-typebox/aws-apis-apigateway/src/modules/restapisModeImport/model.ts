import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const RestapisModeImportModel = {
  ImportRestApiQuery: t.Object({
    failonwarnings: t.Optional(t.Boolean()),
    parameters: t.Optional(t.Record(t.String(), StringSchema)),
    mode: t.Literal('import'),
  }),
  ImportRestApiHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ImportRestApiBody: t.Object({
    body: t.String({
      description:
        'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
    }),
  }),
} as const

export type RestapisModeImportModel = {
  [k in keyof typeof RestapisModeImportModel]: UnwrapSchema<(typeof RestapisModeImportModel)[k]>
}
