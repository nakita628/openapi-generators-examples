import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, ExtensionsSchema } from '../../components/schemas'

export const ExtensionsModel = {
  listExtensionsResponse200: t.Object({ data: t.Optional(t.Array(ExtensionsSchema)) }),
  listExtensionsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateExtensionsParams: t.Object({ bundle: t.String() }),
  updateExtensionsBody: t.Object({
    meta: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({ example: true, description: 'Whether or not the extension is enabled.' }),
          ),
        },
        {
          description:
            'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
        },
      ),
    ),
  }),
  updateExtensionsResponse200: t.Object({ data: t.Optional(ExtensionsSchema) }),
  updateExtensionsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateExtensionsResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateExtensionBundleParams: t.Object({ bundle: t.String(), name: t.String() }),
  updateExtensionBundleBody: t.Object({
    meta: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({ example: true, description: 'Whether or not the extension is enabled.' }),
          ),
        },
        {
          description:
            'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
        },
      ),
    ),
  }),
  updateExtensionBundleResponse200: t.Object({ data: t.Optional(ExtensionsSchema) }),
  updateExtensionBundleResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateExtensionBundleResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type ExtensionsModel = {
  [k in keyof typeof ExtensionsModel]: UnwrapSchema<(typeof ExtensionsModel)[k]>
}
