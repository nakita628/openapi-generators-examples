import { Elysia, t } from 'elysia'
import { ApplySchema, JobOpeningSchema } from '../../components/schemas'
import { ApplyModel } from './model'

export const apply = new Elysia()
  .model({ Apply: ApplySchema, JobOpening: JobOpeningSchema })
  .get('/apply', () => { throw new Error('Not implemented') }, {
    response: { 200: ApplyModel.getOpenRolesResponse200 },
    detail: {
      tags: ['Apply to ReadMe'],
      summary: 'Get open roles',
      description: "Returns all the roles we're hiring for at ReadMe!",
      operationId: 'getOpenRoles',
    },
  })
  .post('/apply', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Apply',
    response: { 200: t.Void() },
    detail: {
      tags: ['Apply to ReadMe'],
      summary: 'Submit your application!',
      description:
        'This endpoint will let you apply to a job at ReadMe programatically, without having to go through our UI!',
      operationId: 'applyToReadMe',
    },
  })
