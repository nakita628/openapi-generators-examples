import { t, type UnwrapSchema } from 'elysia'

export const PutimagerecipepolicyModel = {
  PutImageRecipePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutImageRecipePolicyBody: t.Object({
    imageRecipeArn: t.String({
      pattern:
        '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
      description:
        'The Amazon Resource Name (ARN) of the image recipe that this policy should be applied to.',
    }),
    policy: t.String({ minLength: 1, maxLength: 30000, description: 'The policy to apply.' }),
  }),
} as const

export type PutimagerecipepolicyModel = {
  [k in keyof typeof PutimagerecipepolicyModel]: UnwrapSchema<(typeof PutimagerecipepolicyModel)[k]>
}
