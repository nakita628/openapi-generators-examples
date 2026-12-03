import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { APIErrorSchema } from '../components'

export const htmlCleanHandler = new Hono().post(
  '/html-clean',
  describeRoute({
    deprecated: false,
    description: 'Clean and sanitize untrusted HTML',
    operationId: 'HTMLClean',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.optional(v.file(), '')) } },
        description: '',
        headers: {},
      },
      '400': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'HTML Clean',
    tags: ['WWW'],
  }),
  validator(
    'form',
    v.object({
      content: v.pipe(
        v.string(),
        v.description(
          'The HTML content. This can be either a URL to load from, a file upload (multipart/form-data) or an HTML content string',
        ),
      ),
      'output-type': v.pipe(
        v.string(),
        v.description(
          'The level of sanitization, possible values are: <br><b>plain-text</b>: reduce the content to plain text only (no HTML tags at all) <br><b>simple-text</b>: allow only very basic text formatting tags like b, em, i, strong, u <br><b>basic-html</b>: allow advanced text formatting and hyper links <br><b>basic-html-with-images</b>: same as basic html but also allows image tags <br><b>advanced-html</b>: same as basic html with images but also allows many more common HTML tags like table, ul, dl, pre <br>',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
