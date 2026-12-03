import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessSearchAddressBooksHandler } from '../routes'

export const xAmzTargetAlexaForBusinessSearchAddressBooksHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SearchAddressBooks',
  postXAmzTargetAlexaForBusinessSearchAddressBooksHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
