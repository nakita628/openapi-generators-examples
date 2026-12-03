import { Elysia } from 'elysia'
import { AccessDeniedSchema, ResListSchema, ResolutionsSchema } from '../../components/schemas'
import { ResolutionsModel } from './model'

export const resolutions = new Elysia()
  .model({
    AccessDenied: AccessDeniedSchema,
    ResList: ResListSchema,
    Resolutions: ResolutionsSchema,
  })
  .get('/resolutions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Resolutions', 401: 'AccessDenied' },
    detail: {
      tags: ['Get Resolutions'],
      summary: 'Fetch all available resolution on different OS',
      description: 'Fetch all available resolution on different OS',
      operationId: 'Resolutions',
      security: [{ basicAuth: [] }],
    },
  })
