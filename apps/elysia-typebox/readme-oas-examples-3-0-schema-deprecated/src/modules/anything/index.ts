import { Elysia, t } from 'elysia'
import {
  CategorySchema,
  PetSchema,
  StatusSchema,
  StatusWrapperSchema,
  TagSchema,
  TagDeprecatedSchema,
} from '../../components/schemas'
import { AnythingModel } from './model'

export const anything = new Elysia()
  .model({
    Category: CategorySchema,
    Pet: PetSchema,
    Status: StatusSchema,
    StatusWrapper: StatusWrapperSchema,
    Tag: TagSchema,
    TagDeprecated: TagDeprecatedSchema,
  })
  .post('/anything', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AnythingModel.postAnythingQuery,
    body: 'Pet',
    response: { 200: AnythingModel.postAnythingResponse200, 400: t.Void() },
    detail: {
      tags: [],
      description:
        'https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#operationObject',
      operationId: 'postAnything',
    },
  })
