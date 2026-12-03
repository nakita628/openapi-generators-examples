import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const htmlCleanHandler = new Hono().post(
  '/html-clean',
  tbValidator(
    'form',
    Type.Object({
      content: Type.String({
        description:
          'The HTML content. This can be either a URL to load from, a file upload (multipart/form-data) or an HTML content string',
      }),
      'output-type': Type.String({
        description:
          'The level of sanitization, possible values are: <br><b>plain-text</b>: reduce the content to plain text only (no HTML tags at all) <br><b>simple-text</b>: allow only very basic text formatting tags like b, em, i, strong, u <br><b>basic-html</b>: allow advanced text formatting and hyper links <br><b>basic-html-with-images</b>: same as basic html but also allows image tags <br><b>advanced-html</b>: same as basic html with images but also allows many more common HTML tags like table, ul, dl, pre <br>',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
