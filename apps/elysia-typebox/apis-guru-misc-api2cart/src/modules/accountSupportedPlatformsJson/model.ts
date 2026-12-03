import { t, type UnwrapSchema } from 'elysia'

export const AccountSupportedPlatformsJsonModel = {
  AccountSupportedPlatformsResponse200: t.Object({
    result: t.Optional(
      t.Object({
        supported_platforms: t.Optional(
          t.Array(
            t.Object({
              cart_id: t.Optional(t.String()),
              cart_method: t.Optional(t.String()),
              cart_name: t.Optional(t.String()),
              cart_versions: t.Optional(t.String()),
              params: t.Optional(
                t.Object({
                  additional: t.Optional(
                    t.Array(
                      t.Object({
                        description: t.Optional(t.String()),
                        name: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  required: t.Optional(
                    t.Array(
                      t.Array(
                        t.Object({
                          description: t.Optional(t.String()),
                          name: t.Optional(t.String()),
                        }),
                      ),
                    ),
                  ),
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type AccountSupportedPlatformsJsonModel = {
  [k in keyof typeof AccountSupportedPlatformsJsonModel]: UnwrapSchema<
    (typeof AccountSupportedPlatformsJsonModel)[k]
  >
}
