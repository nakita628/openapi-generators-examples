import { Hono } from 'hono'
import { getLexicalcategoriesLanguageHandler } from '../routes'

export const lexicalcategoriesHandler = new Hono().get(
  '/lexicalcategories/:language',
  getLexicalcategoriesLanguageHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
