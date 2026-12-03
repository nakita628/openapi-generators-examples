import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessSearchRoomsHandler } from '../routes'

export const xAmzTargetAlexaForBusinessSearchRoomsHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SearchRooms',
  postXAmzTargetAlexaForBusinessSearchRoomsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
