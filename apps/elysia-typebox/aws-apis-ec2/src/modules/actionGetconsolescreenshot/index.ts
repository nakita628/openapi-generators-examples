import { Elysia, t } from 'elysia'
import { ActionGetconsolescreenshotModel } from './model'

export const actionGetconsolescreenshot = new Elysia()
  .get('/#Action=GetConsoleScreenshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetconsolescreenshotModel.GET_GetConsoleScreenshotQuery,
    headers: ActionGetconsolescreenshotModel.GET_GetConsoleScreenshotHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieve a JPG-format screenshot of a running instance to help with troubleshooting.</p> <p>The returned content is Base64-encoded.</p>',
      operationId: 'GET_GetConsoleScreenshot',
    },
  })
  .post('/#Action=GetConsoleScreenshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetconsolescreenshotModel.POST_GetConsoleScreenshotQuery,
    headers: ActionGetconsolescreenshotModel.POST_GetConsoleScreenshotHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieve a JPG-format screenshot of a running instance to help with troubleshooting.</p> <p>The returned content is Base64-encoded.</p>',
      operationId: 'POST_GetConsoleScreenshot',
    },
  })
