import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, RelationsSchema } from '../../components/schemas'

export const RelationsModel = {
  getRelationsResponse200: t.Object({ data: t.Optional(t.Array(RelationsSchema)) }),
  getRelationsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getRelationsResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createRelationBody: t.Object({
    collection_many: t.Optional(
      t.String({
        example: 'articles',
        description: 'Collection that has the field that holds the foreign key.',
      }),
    ),
    collection_one: t.Optional(
      t.String({
        example: 'authors',
        description: 'Collection on the _one_ side of the relationship.',
      }),
    ),
    field_many: t.Optional(
      t.String({
        example: 'author',
        description: 'Foreign key. Field that holds the primary key of the related collection.',
      }),
    ),
    field_one: t.Optional(
      t.String({
        example: 'books',
        description: 'Alias column that serves as the _one_ side of the relationship.',
      }),
    ),
    junction_field: t.Optional(
      t.String({
        description:
          'Field on the junction table that holds the primary key of the related collection.',
      }),
    ),
  }),
  createRelationResponse200: t.Object({ data: t.Optional(RelationsSchema) }),
  createRelationResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createRelationResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getRelationParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getRelationResponse200: t.Object({ data: t.Optional(RelationsSchema) }),
  getRelationResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getRelationResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteRelationParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteRelationResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteRelationResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateRelationParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updateRelationBody: t.Object({
    collection_many: t.Optional(
      t.String({ description: 'Collection that has the field that holds the foreign key.' }),
    ),
    collection_one: t.Optional(
      t.String({ description: 'Collection on the _one_ side of the relationship.' }),
    ),
    field_many: t.Optional(
      t.String({
        description: 'Foreign key. Field that holds the primary key of the related collection.',
      }),
    ),
    field_one: t.Optional(
      t.String({
        example: 'books',
        description: 'Alias column that serves as the _one_ side of the relationship.',
      }),
    ),
    junction_field: t.Optional(
      t.String({
        description:
          'Field on the junction table that holds the primary key of the related collection.',
      }),
    ),
  }),
  updateRelationResponse200: t.Object({ data: t.Optional(RelationsSchema) }),
  updateRelationResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateRelationResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type RelationsModel = {
  [k in keyof typeof RelationsModel]: UnwrapSchema<(typeof RelationsModel)[k]>
}
