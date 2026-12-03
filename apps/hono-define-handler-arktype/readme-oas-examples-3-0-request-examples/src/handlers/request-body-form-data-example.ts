import { Hono } from 'hono'
import { postRequestBodyFormDataExampleHandler } from '../routes'

export const requestBodyFormDataExampleHandler = new Hono().post(
  '/requestBody-form-data-example',
  postRequestBodyFormDataExampleHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
