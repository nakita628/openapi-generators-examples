import { Elysia, t } from 'elysia'
import { CommentsModel } from './model'

export const comments = new Elysia()
  .get('/comments/:comment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.comments_readParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Comments'],
      summary: 'Retrieve a comment',
      description:
        'Retrieves the details of a comment\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested comment, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'comments_read',
    },
  })
  .put('/comments/:comment_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.comments_putParams,
    body: CommentsModel.comments_putBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Comments'],
      summary: 'Update a comment',
      description:
        'Updates the specified comment by setting the values of the parameters passed. Any parameters not provided will be left unchanged.\n#### Returns\nReturns JSON with a `data` key containing the new representation of the updated comment, if the request is successful.\n\nIf the request is unsuccessful, JSON with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'comments_put',
    },
  })
  .delete('/comments/:comment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.comments_deleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Comments'],
      summary: 'Delete a comment',
      description:
        'Deletes a comment. This action can be undone by setting deleted to False in a comment update request.\n#### Returns\nIf the request is successful, no content is returned.\n\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'comments_delete',
    },
  })
