import { Elysia } from 'elysia'
import { AbilitySchema, ErrorSchema, PolicySchema, StarSchema } from '../../components/schemas'
import { StarsUpdateModel } from './model'

export const starsUpdate = new Elysia()
  .model({ Ability: AbilitySchema, Error: ErrorSchema, Policy: PolicySchema, Star: StarSchema })
  .post('/stars.update', ({ body }) => { throw new Error('Not implemented') }, {
    body: StarsUpdateModel.starsUpdateBody,
    response: {
      200: StarsUpdateModel.starsUpdateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: StarsUpdateModel.starsUpdateResponse429,
    },
    detail: {
      tags: ['Stars'],
      summary: 'Update a stars order in the sidebar',
      description:
        'Update the position of a starred document in the sidebar. The index parameter determines the display order relative to other starred documents.',
      operationId: 'starsUpdate',
    },
  })
