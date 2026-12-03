import { t, type UnwrapSchema } from 'elysia'
import { AttributesSchema, TagSchema } from '../../components/schemas'

export const InputsModel = {
  ListInputsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListInputsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateInputHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateInputBody: t.Object({
    inputName: t.String({
      pattern: '^[a-zA-Z][a-zA-Z0-9_]*$',
      minLength: 1,
      maxLength: 128,
      description: 'The name you want to give to the input.',
    }),
    inputDescription: t.Optional(
      t.String({ maxLength: 128, description: 'A brief description of the input.' }),
    ),
    inputDefinition: t.Object(
      { attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])) },
      { description: 'The definition of the input.' },
    ),
    tags: t.Optional(
      t.Array(TagSchema, { description: 'Metadata that can be used to manage the input.' }),
    ),
  }),
  DescribeInputParams: t.Object({
    inputName: t.String({ pattern: '^[a-zA-Z][a-zA-Z0-9_]*$', minLength: 1, maxLength: 128 }),
  }),
  DescribeInputHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateInputParams: t.Object({
    inputName: t.String({ pattern: '^[a-zA-Z][a-zA-Z0-9_]*$', minLength: 1, maxLength: 128 }),
  }),
  UpdateInputHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateInputBody: t.Object({
    inputDescription: t.Optional(
      t.String({ maxLength: 128, description: 'A brief description of the input.' }),
    ),
    inputDefinition: t.Object(
      { attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])) },
      { description: 'The definition of the input.' },
    ),
  }),
  DeleteInputParams: t.Object({
    inputName: t.String({ pattern: '^[a-zA-Z][a-zA-Z0-9_]*$', minLength: 1, maxLength: 128 }),
  }),
  DeleteInputHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type InputsModel = { [k in keyof typeof InputsModel]: UnwrapSchema<(typeof InputsModel)[k]> }
