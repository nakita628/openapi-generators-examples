import { Elysia } from 'elysia'
import { AbilitySchema, ErrorSchema, PolicySchema, StarSchema } from '../../components/schemas'
import { StarsCreateModel } from './model'

export const starsCreate = new Elysia()
  .model({ Ability: AbilitySchema, Error: ErrorSchema, Policy: PolicySchema, Star: StarSchema })
  .post('/stars.create', ({ body }) => { throw new Error('Not implemented') }, {
    body: StarsCreateModel.starsCreateBody,
    response: {
      200: StarsCreateModel.starsCreateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: StarsCreateModel.starsCreateResponse429,
    },
    detail: {
      tags: ['Stars'],
      summary: 'Create a star',
      description:
        'Stars a document or collection so it appears in the users sidebar. One of either `documentId` or `collectionId` must be provided.',
      operationId: 'starsCreate',
    },
  })
