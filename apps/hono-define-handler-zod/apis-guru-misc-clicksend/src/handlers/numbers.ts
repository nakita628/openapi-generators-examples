import { Hono } from 'hono'
import {
  getNumbersHandler,
  postNumbersBuyDedicatedNumberHandler,
  getNumbersSearchCountrySearch1SearchType2Handler,
} from '../routes'

export const numbersHandler = new Hono()
  .get(
    '/numbers',
    getNumbersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/numbers/buy/:dedicated_number',
    postNumbersBuyDedicatedNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/search/:country?:search=1&:search_type=2',
    getNumbersSearchCountrySearch1SearchType2Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
