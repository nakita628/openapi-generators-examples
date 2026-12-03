import { Hono } from 'hono'
import {
  putRequestBodyPrimitiveExampleHandler,
  postRequestBodyPrimitiveExampleHandler,
  patchRequestBodyPrimitiveExampleHandler,
} from '../routes'

export const requestBodyPrimitiveExampleHandler = new Hono()
  .put(
    '/requestBody-primitive-example',
    putRequestBodyPrimitiveExampleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/requestBody-primitive-example',
    postRequestBodyPrimitiveExampleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/requestBody-primitive-example',
    patchRequestBodyPrimitiveExampleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
