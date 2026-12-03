import { Elysia, t } from 'elysia'
import { ProblemDetailsSchema } from '../../components/schemas'
import { UserimageModel } from './model'

export const userimage = new Elysia()
  .model({ ProblemDetails: ProblemDetailsSchema })
  .get('/UserImage', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserimageModel.GetUserImageQuery,
    response: { 200: t.Void(), 400: 'ProblemDetails', 404: 'ProblemDetails', 503: t.Void() },
    detail: { tags: ['Image'], summary: 'Get user profile image.', operationId: 'GetUserImage' },
  })
  .post('/UserImage', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserimageModel.PostUserImageQuery,
    response: {
      204: t.Void(),
      400: 'ProblemDetails',
      401: t.Void(),
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Image'],
      summary: 'Sets the user image.',
      operationId: 'PostUserImage',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .delete('/UserImage', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserimageModel.DeleteUserImageQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Image'],
      summary: "Delete the user's image.",
      operationId: 'DeleteUserImage',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .head('/UserImage', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserimageModel.HeadUserImageQuery,
    response: { 200: t.Void(), 400: 'ProblemDetails', 404: 'ProblemDetails', 503: t.Void() },
    detail: { tags: ['Image'], summary: 'Get user profile image.', operationId: 'HeadUserImage' },
  })
