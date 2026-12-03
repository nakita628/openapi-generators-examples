import { Elysia, t } from 'elysia'
import {
  CardBaseSchema,
  CardDeletionSchema,
  CardDescriptionSchema,
  CardEditableSchema,
  CardIdSchema,
  CardOrderEditableSchema,
  CardUpdatableSchema,
  DeletedSchema,
  ErrorSchema,
  FailureStatusCodeSchema,
  LocalFilePathSchema,
  RemoteFileUrlSchema,
} from '../../components/schemas'
import { CardsModel } from './model'

export const cards = new Elysia()
  .model({
    CardBase: CardBaseSchema,
    CardDeletion: CardDeletionSchema,
    CardDescription: CardDescriptionSchema,
    CardEditable: CardEditableSchema,
    CardId: CardIdSchema,
    CardOrderEditable: CardOrderEditableSchema,
    CardUpdatable: CardUpdatableSchema,
    Deleted: DeletedSchema,
    Error: ErrorSchema,
    FailureStatusCode: FailureStatusCodeSchema,
    LocalFilePath: LocalFilePathSchema,
    RemoteFileUrl: RemoteFileUrlSchema,
  })
  .get('/cards', ({ query }) => { throw new Error('Not implemented') }, {
    query: CardsModel.cards_listQuery,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Cards'],
      summary: 'List',
      description:
        'Returns a list of your cards. The cards are returned sorted by creation date, with the most recently created addresses appearing first.',
      operationId: 'cards_list',
    },
  })
  .post('/cards', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CardEditable',
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Cards'],
      summary: 'Create',
      description: 'Creates a new card given information',
      operationId: 'card_create',
    },
  })
  .get('/cards/:card_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardsModel.card_retrieveParams,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Cards'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing card. You need only supply the unique customer identifier that was returned upon card creation.',
      operationId: 'card_retrieve',
    },
  })
  .post('/cards/:card_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.card_updateParams,
    body: 'CardUpdatable',
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Cards'],
      summary: 'Update',
      description:
        'Update the details of an existing card. You need only supply the unique identifier that was returned upon card creation.',
      operationId: 'card_update',
    },
  })
  .delete('/cards/:card_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardsModel.card_deleteParams,
    response: { 200: 'CardDeletion', default: 'Error' },
    detail: {
      tags: ['Cards'],
      summary: 'Delete',
      description:
        'Delete an existing card. You need only supply the unique identifier that was returned upon card creation.',
      operationId: 'card_delete',
    },
  })
  .get('/cards/:card_id/orders', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.card_orders_retrieveParams,
    query: CardsModel.card_orders_retrieveQuery,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Card Orders'],
      summary: 'Retrieve',
      description: 'Retrieves the card orders associated with the given card id.',
      operationId: 'card_orders_retrieve',
    },
  })
  .post('/cards/:card_id/orders', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.card_order_createParams,
    body: 'CardOrderEditable',
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Card Orders'],
      summary: 'Create',
      description: 'Creates a new card order given information',
      operationId: 'card_order_create',
    },
  })
