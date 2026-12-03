import { t, type UnwrapSchema } from 'elysia'

export const TermsOfServicesModel = {
  get_terms_of_servicesQuery: t.Object({
    tos_type: t.Optional(t.UnionEnum(['external', 'managed'], { default: undefined })),
  }),
  post_terms_of_servicesBody: t.Object({
    status: t.UnionEnum(['enabled', 'disabled'], {
      example: 'enabled',
      description: 'Whether this terms of service is active.',
      default: undefined,
    }),
    tos_type: t.Optional(
      t.UnionEnum(['external', 'managed'], {
        example: 'managed',
        description: 'The type of user to set the terms of\nservice for.',
        default: undefined,
      }),
    ),
    text: t.String({
      example: 'By collaborating on this file you are accepting...',
      description:
        'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
    }),
  }),
  get_terms_of_services_idParams: t.Object({ terms_of_service_id: t.String() }),
  put_terms_of_services_idParams: t.Object({ terms_of_service_id: t.String() }),
  put_terms_of_services_idBody: t.Object({
    status: t.UnionEnum(['enabled', 'disabled'], {
      example: 'enabled',
      description: 'Whether this terms of service is active.',
      default: undefined,
    }),
    text: t.String({
      example: 'By collaborating on this file you are accepting...',
      description:
        'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
    }),
  }),
} as const

export type TermsOfServicesModel = {
  [k in keyof typeof TermsOfServicesModel]: UnwrapSchema<(typeof TermsOfServicesModel)[k]>
}
