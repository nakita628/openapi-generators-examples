import { Elysia, t } from 'elysia'
import {
  InvalidInputExceptionSchema,
  ItemSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringTypeSchema,
} from '../../components/schemas'
import { ItemsModel } from './model'

export const items = new Elysia()
  .model({
    InvalidInputException: InvalidInputExceptionSchema,
    Item: ItemSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StringType: StringTypeSchema,
  })
  .post('/items', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ItemsModel.PutItemsHeaders,
    body: ItemsModel.PutItemsBody,
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        'Adds one or more items to an Items dataset. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/importing-items.html">Importing Items Incrementally</a>. ',
      operationId: 'PutItems',
    },
  })
