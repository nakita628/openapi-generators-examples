import { Hono } from 'hono'
import { postSubmitHandler } from '../routes'

export const submitHandler = new Hono().post(
  '/submit',
  postSubmitHandler(async (c) => { throw new Error('Not implemented') }),
)
