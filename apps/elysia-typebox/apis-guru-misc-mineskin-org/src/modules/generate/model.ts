import { t, type UnwrapSchema } from 'elysia'
import { GenerateOptionsSchema, SkinInfoSchema } from '../../components/schemas'

export const GenerateModel = {
  postGenerateUploadHeaders: t.Object({ 'user-agent': t.String() }),
  postGenerateUploadBody: t.Intersect([
    GenerateOptionsSchema,
    t.Object({ file: t.Optional(t.File()) }),
  ]),
  postGenerateUploadResponse200: t.Intersect([
    SkinInfoSchema,
    t.Object({
      duplicate: t.Optional(t.Boolean()),
      nextRequest: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ]),
  postGenerateUploadResponse400: t.Object({
    error: t.String({ description: 'Error message' }),
    errorCode: t.Optional(
      t.String({
        description:
          'Consistent error code, see [AuthError](https://github.com/MineSkin/api.mineskin.org/blob/793a926cbe4b90887ed8164c9eccfcb542fdeadb/src/generator/Authentication.ts#L580) & [GenError](https://github.com/MineSkin/api.mineskin.org/blob/47a5f51dc664e0f730b0073f70b2fc295e14ca3b/src/generator/Generator.ts#L1093)',
      }),
    ),
  }),
  postGenerateUploadResponse429: t.Object({
    delay: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "The API's current delay in seconds" }),
    ),
    error: t.String({ description: 'Error message' }),
    nextRequest: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Unix timestamp when the next request is allowed',
      }),
    ),
  }),
  postGenerateUploadResponse500: t.Object({
    error: t.String({ description: 'Error message' }),
    errorCode: t.Optional(
      t.String({
        description:
          'Consistent error code, see [AuthError](https://github.com/MineSkin/api.mineskin.org/blob/793a926cbe4b90887ed8164c9eccfcb542fdeadb/src/generator/Authentication.ts#L580) & [GenError](https://github.com/MineSkin/api.mineskin.org/blob/47a5f51dc664e0f730b0073f70b2fc295e14ca3b/src/generator/Generator.ts#L1093)',
      }),
    ),
  }),
  postGenerateUrlHeaders: t.Object({ 'user-agent': t.String() }),
  postGenerateUrlBody: t.Intersect([
    GenerateOptionsSchema,
    t.Object({ url: t.Optional(t.String()) }),
  ]),
  postGenerateUrlResponse200: t.Intersect([
    SkinInfoSchema,
    t.Object({
      duplicate: t.Optional(t.Boolean()),
      nextRequest: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ]),
  postGenerateUrlResponse400: t.Object({
    error: t.String({ description: 'Error message' }),
    errorCode: t.Optional(
      t.String({
        description:
          'Consistent error code, see [AuthError](https://github.com/MineSkin/api.mineskin.org/blob/793a926cbe4b90887ed8164c9eccfcb542fdeadb/src/generator/Authentication.ts#L580) & [GenError](https://github.com/MineSkin/api.mineskin.org/blob/47a5f51dc664e0f730b0073f70b2fc295e14ca3b/src/generator/Generator.ts#L1093)',
      }),
    ),
  }),
  postGenerateUrlResponse429: t.Object({
    delay: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "The API's current delay in seconds" }),
    ),
    error: t.String({ description: 'Error message' }),
    nextRequest: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Unix timestamp when the next request is allowed',
      }),
    ),
  }),
  postGenerateUrlResponse500: t.Object({
    error: t.String({ description: 'Error message' }),
    errorCode: t.Optional(
      t.String({
        description:
          'Consistent error code, see [AuthError](https://github.com/MineSkin/api.mineskin.org/blob/793a926cbe4b90887ed8164c9eccfcb542fdeadb/src/generator/Authentication.ts#L580) & [GenError](https://github.com/MineSkin/api.mineskin.org/blob/47a5f51dc664e0f730b0073f70b2fc295e14ca3b/src/generator/Generator.ts#L1093)',
      }),
    ),
  }),
  postGenerateUserHeaders: t.Object({ 'user-agent': t.String() }),
  postGenerateUserBody: t.Intersect([
    GenerateOptionsSchema,
    t.Object({ uuid: t.Optional(t.String({ minLength: 32, maxLength: 36 })) }),
  ]),
  postGenerateUserResponse200: t.Intersect([
    SkinInfoSchema,
    t.Object({
      duplicate: t.Optional(t.Boolean()),
      nextRequest: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ]),
  postGenerateUserResponse400: t.Object({
    error: t.String({ description: 'Error message' }),
    errorCode: t.Optional(
      t.String({
        description:
          'Consistent error code, see [AuthError](https://github.com/MineSkin/api.mineskin.org/blob/793a926cbe4b90887ed8164c9eccfcb542fdeadb/src/generator/Authentication.ts#L580) & [GenError](https://github.com/MineSkin/api.mineskin.org/blob/47a5f51dc664e0f730b0073f70b2fc295e14ca3b/src/generator/Generator.ts#L1093)',
      }),
    ),
  }),
  postGenerateUserResponse429: t.Object({
    delay: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "The API's current delay in seconds" }),
    ),
    error: t.String({ description: 'Error message' }),
    nextRequest: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Unix timestamp when the next request is allowed',
      }),
    ),
  }),
  postGenerateUserResponse500: t.Object({
    error: t.String({ description: 'Error message' }),
    errorCode: t.Optional(
      t.String({
        description:
          'Consistent error code, see [AuthError](https://github.com/MineSkin/api.mineskin.org/blob/793a926cbe4b90887ed8164c9eccfcb542fdeadb/src/generator/Authentication.ts#L580) & [GenError](https://github.com/MineSkin/api.mineskin.org/blob/47a5f51dc664e0f730b0073f70b2fc295e14ca3b/src/generator/Generator.ts#L1093)',
      }),
    ),
  }),
} as const

export type GenerateModel = {
  [k in keyof typeof GenerateModel]: UnwrapSchema<(typeof GenerateModel)[k]>
}
