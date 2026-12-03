import { Hono } from 'hono'
import { getSearchContactsListsQQHandler } from '../routes'

export const searchHandler = new Hono().get(
  '/search/contacts-lists?q=:q',
  getSearchContactsListsQQHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
