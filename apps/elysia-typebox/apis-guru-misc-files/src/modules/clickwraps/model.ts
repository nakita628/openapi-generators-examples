import { t, type UnwrapSchema } from 'elysia'
import { ClickwrapEntitySchema } from '../../components/schemas'

export const ClickwrapsModel = {
  GetClickwrapsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetClickwrapsResponse200: t.Array(ClickwrapEntitySchema),
  PostClickwrapsBody: t.Form({
    body: t.Optional(
      t.String({
        example: '[Legal body text]',
        description: 'Body text of Clickwrap (supports Markdown formatting).',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Example Site NDA for Files.com Use',
        description:
          'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
      }),
    ),
    use_with_bundles: t.Optional(
      t.UnionEnum(['none', 'available', 'require'], {
        example: 'example',
        description: 'Use this Clickwrap for Bundles?',
        default: undefined,
      }),
    ),
    use_with_inboxes: t.Optional(
      t.UnionEnum(['none', 'available', 'require'], {
        example: 'example',
        description: 'Use this Clickwrap for Inboxes?',
        default: undefined,
      }),
    ),
    use_with_users: t.Optional(
      t.UnionEnum(['none', 'require'], {
        example: 'example',
        description:
          'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
        default: undefined,
      }),
    ),
  }),
  GetClickwrapsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteClickwrapsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchClickwrapsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchClickwrapsIdBody: t.Form({
    body: t.Optional(
      t.String({
        example: '[Legal body text]',
        description: 'Body text of Clickwrap (supports Markdown formatting).',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Example Site NDA for Files.com Use',
        description:
          'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
      }),
    ),
    use_with_bundles: t.Optional(
      t.UnionEnum(['none', 'available', 'require'], {
        example: 'example',
        description: 'Use this Clickwrap for Bundles?',
        default: undefined,
      }),
    ),
    use_with_inboxes: t.Optional(
      t.UnionEnum(['none', 'available', 'require'], {
        example: 'example',
        description: 'Use this Clickwrap for Inboxes?',
        default: undefined,
      }),
    ),
    use_with_users: t.Optional(
      t.UnionEnum(['none', 'require'], {
        example: 'example',
        description:
          'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
        default: undefined,
      }),
    ),
  }),
} as const

export type ClickwrapsModel = {
  [k in keyof typeof ClickwrapsModel]: UnwrapSchema<(typeof ClickwrapsModel)[k]>
}
