import { t, type UnwrapSchema } from 'elysia'

export const EntitiesModel = {
  list_entitiesQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Return the page of entries after this one.' })),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      }),
    ),
  }),
  retrieve_an_entityParams: t.Object({
    entity_id: t.String({ description: 'The identifier of the Entity to retrieve.' }),
  }),
  create_a_supplemental_document_for_an_entityParams: t.Object({
    entity_id: t.String({ description: 'The identifier of the Entity to retrieve.' }),
  }),
} as const

export type EntitiesModel = {
  [k in keyof typeof EntitiesModel]: UnwrapSchema<(typeof EntitiesModel)[k]>
}
