import { Hono } from 'hono'
import { getCartMethodsJsonHandler } from '../routes'

export const cartMethodsJsonHandler = new Hono().get(
  '/cart.methods.json',
  getCartMethodsJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
