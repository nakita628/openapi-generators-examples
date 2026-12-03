import { t, type UnwrapSchema } from 'elysia'

export const EdgeModel = {
  getValidTokensResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getValidTokensResponse413: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTooLarge', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'You provided more data than we can handle. Unleash accepts at most X MB.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  getValidTokensResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  edgeCreateOrReturnTokensResponse400: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ValidationError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  edgeCreateOrReturnTokensResponse403: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'NoAccessError', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  edgeCreateOrReturnTokensResponse413: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTooLarge', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example: 'You provided more data than we can handle. Unleash accepts at most X MB.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
  edgeCreateOrReturnTokensResponse415: t.Object({
    id: t.Optional(
      t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the error instance',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'ContentTypeerror', description: 'The name of the error kind' }),
    ),
    message: t.Optional(
      t.String({
        example:
          'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
        description: 'A description of what went wrong.',
      }),
    ),
  }),
} as const

export type EdgeModel = { [k in keyof typeof EdgeModel]: UnwrapSchema<(typeof EdgeModel)[k]> }
